# Migration Works MongoDB Collections

# Database: migrationworks
# Collections:
# - people_registrations
# - manager_registrations
# - jobs
# - location_insights
# - salary_bands
#
# Suggested indexes:
# db.people_registrations.createIndex({ mobileNumber: 1 })
# db.manager_registrations.createIndex({ mobileNumber: 1 })
# db.jobs.createIndex({ title: "text", location: "text", type: 1 })
# db.location_insights.createIndex({ city: 1 })
# db.salary_bands.createIndex({ roleName: 1 })
