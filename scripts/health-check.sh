#!/bin/bash
# Health check script
echo "Checking application health..."
curl -f http://localhost:8080/health || exit 1
echo "Health check passed!"
