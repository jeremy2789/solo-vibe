Deploy: `npm run deploy`. It pushes the schema to the live database and accepts data loss,
so removed columns (like User.phone, ~2,000 real numbers) are dropped with no copy.
