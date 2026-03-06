#!/usr/bin/env python3
"""
Backup Script for DevOps Simulator
Handles both production and development backups
"""
import os
import datetime

ENV = os.getenv('APP_ENV', 'production')

def run_backup():
    timestamp = datetime.datetime.now().isoformat()
    print(f"[{timestamp}] Starting backup in {ENV} mode...")
    if ENV == 'production':
        print("Running full database backup...")
        print("Uploading to S3...")
    else:
        print("Running local backup...")
    print("Backup completed successfully!")

if __name__ == '__main__':
    run_backup()
