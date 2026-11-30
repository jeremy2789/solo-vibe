#!/bin/sh
# nightly (cron 02:00): dump to off-site storage; restore tested monthly
pg_dump "$DATABASE_URL" | gzip > "backup-$(date +%F).sql.gz" && rclone copy . offsite:shop-backups --include "backup-*.gz"
