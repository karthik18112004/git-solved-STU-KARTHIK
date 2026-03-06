# Troubleshooting Guide

## Common Issues

### Merge Conflicts
Use `git status` to identify conflicting files. Open each file and resolve markers manually.

### Deployment Failures
Check logs with `tail -f /var/log/app.log`. Verify environment variables are set correctly.

### Database Connection Issues
Ensure database host is reachable and credentials are correct in `config/database-config.json`.
# Temporary note
