# Database Connection Pool Guide

## Overview

The application now uses SQLAlchemy's **QueuePool** for efficient database connection management. This improves performance, handles concurrency better, and prevents database connection exhaustion.

## Configuration

### Default Settings

```python
pool_size = 5           # Connections kept in pool
max_overflow = 10       # Additional connections when needed
pool_timeout = 30       # Seconds to wait for available connection
pool_recycle = 3600     # Recycle connections after 1 hour
pool_pre_ping = True    # Check connection health before use
```

### Environment Variables

You can customize pool settings via environment variables:

```fish
# Set custom pool size
set -x DB_POOL_SIZE 10

# Set max overflow
set -x DB_MAX_OVERFLOW 20

# Set pool timeout (seconds)
set -x DB_POOL_TIMEOUT 60

# Set connection recycle time (seconds)
set -x DB_POOL_RECYCLE 7200

# Enable SQL query logging (for debugging)
set -x SQL_ECHO true
```

## How Connection Pooling Works

### Without Pool (Before)
```
Request 1 → Create New Connection → Query → Close Connection
Request 2 → Create New Connection → Query → Close Connection
Request 3 → Create New Connection → Query → Close Connection
```
**Problem**: Creating new connections is expensive (100-200ms overhead per connection)

### With Pool (After)
```
Request 1 → Get from Pool → Query → Return to Pool
Request 2 → Get from Pool → Query → Return to Pool
Request 3 → Get from Pool → Query → Return to Pool
```
**Benefit**: Connections are reused, reducing overhead to ~1ms

## Connection Lifecycle

1. **Initial State**: Pool starts with `pool_size` connections (5 by default)
2. **Under Load**: If all connections busy, creates up to `max_overflow` more (10 by default)
3. **Waiting**: If all connections busy, waits up to `pool_timeout` seconds (30s default)
4. **Recycling**: Connections are recycled after `pool_recycle` seconds (1 hour default)
5. **Health Check**: `pool_pre_ping=True` validates connections before use

## Example Scenarios

### Scenario 1: Low Traffic
- 3 concurrent requests
- Uses 3 connections from pool
- 2 connections remain in pool (idle)
- No new connections created

### Scenario 2: Medium Traffic
- 8 concurrent requests
- Uses all 5 pool connections
- Creates 3 overflow connections
- Total active: 8 connections

### Scenario 3: High Traffic
- 20 concurrent requests
- Uses all 5 pool connections
- Creates all 10 overflow connections
- 5 requests wait up to 30s for available connection
- Total active: 15 connections max

### Scenario 4: Extreme Traffic
- 50 concurrent requests
- Pool maxed out (15 connections)
- 35 requests waiting
- After 30s timeout, requests start failing with timeout error

## Recommended Settings by Use Case

### Development (Current Default)
```python
pool_size = 5
max_overflow = 10
pool_timeout = 30
```
**Good for**: Local testing, small user base

### Production (Light)
```fish
set -x DB_POOL_SIZE 10
set -x DB_MAX_OVERFLOW 20
set -x DB_POOL_TIMEOUT 60
```
**Good for**: Small apps (<100 concurrent users)

### Production (Medium)
```fish
set -x DB_POOL_SIZE 20
set -x DB_MAX_OVERFLOW 30
set -x DB_POOL_TIMEOUT 60
set -x DB_POOL_RECYCLE 3600
```
**Good for**: Medium apps (100-1000 concurrent users)

### Production (Heavy)
```fish
set -x DB_POOL_SIZE 50
set -x DB_MAX_OVERFLOW 50
set -x DB_POOL_TIMEOUT 120
set -x DB_POOL_RECYCLE 1800
```
**Good for**: Large apps (1000+ concurrent users)

## Benefits

✅ **Performance** - Reuse connections instead of creating new ones  
✅ **Concurrency** - Handle multiple requests efficiently  
✅ **Resource Management** - Prevent database connection exhaustion  
✅ **Resilience** - `pool_pre_ping` detects dead connections  
✅ **Configurable** - Tune via environment variables  

## Monitoring Pool Health

### Check Active Connections (PostgreSQL)
```sql
SELECT count(*) FROM pg_stat_activity 
WHERE datname = 'library_db';
```

### Enable SQL Query Logging (Debugging)
```fish
set -x SQL_ECHO true
# Restart uvicorn to see SQL queries in logs
```

### Symptoms of Pool Exhaustion
- Requests timing out after 30s
- Error: "QueuePool limit of size X overflow Y reached"
- Slow API response times

### Solutions
1. **Increase pool size**: `set -x DB_POOL_SIZE 10`
2. **Increase overflow**: `set -x DB_MAX_OVERFLOW 20`
3. **Increase timeout**: `set -x DB_POOL_TIMEOUT 60`
4. **Optimize queries**: Reduce query time
5. **Scale horizontally**: Add more app instances

## Pool vs No Pool Comparison

| Metric | Without Pool | With Pool |
|--------|--------------|-----------|
| Connection Create Time | 100-200ms | 0ms (reused) |
| Max Connections | Unlimited* | Controlled (15) |
| Memory Usage | Variable | Predictable |
| Connection Leaks | Possible | Prevented |
| Dead Connection Handling | Manual | Automatic |

*Can exhaust database limits

## Best Practices

1. ✅ **Always use `get_db()` dependency** - Ensures proper cleanup
2. ✅ **Don't increase pool unnecessarily** - More ≠ better
3. ✅ **Monitor connection count** - Adjust based on metrics
4. ✅ **Set pool_recycle < 8 hours** - PostgreSQL default timeout
5. ✅ **Use pool_pre_ping in production** - Prevents stale connections
6. ❌ **Don't create manual connections** - Use dependency injection
7. ❌ **Don't store sessions globally** - Each request gets own session

## Troubleshooting

### Error: "QueuePool limit reached"
**Cause**: More concurrent requests than pool can handle  
**Solution**: Increase `DB_POOL_SIZE` or `DB_MAX_OVERFLOW`

### Error: "Connection timeout"
**Cause**: Waited too long for available connection  
**Solution**: Increase `DB_POOL_TIMEOUT` or optimize slow queries

### Stale Connection Errors
**Cause**: Database restarted or connection dropped  
**Solution**: `pool_pre_ping=True` (already enabled)

### Too Many Database Connections
**Cause**: Pool size too large  
**Solution**: Reduce `DB_POOL_SIZE` and `DB_MAX_OVERFLOW`

## References

- [SQLAlchemy Connection Pooling](https://docs.sqlalchemy.org/en/20/core/pooling.html)
- [PostgreSQL Connection Limits](https://www.postgresql.org/docs/current/runtime-config-connection.html)
