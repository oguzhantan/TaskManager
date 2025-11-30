using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManager.Infrastructure.Data
{
    public class ApplicationDbContextFactory : IDesignTimeDbContextFactory<ApplicationDbContext>
    {
        public ApplicationDbContext CreateDbContext(string[] args)
        {
            var envPath = Environment.GetEnvironmentVariable("TASKS_DB_PATH");
            var dbPath = !string.IsNullOrWhiteSpace(envPath)
                ? envPath
                : Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), "..", "TaskManager.Infrastructure", "tasks.db"));

            var optionsBuilder = new DbContextOptionsBuilder<ApplicationDbContext>();
            optionsBuilder.UseSqlite($"Data Source={dbPath}");

            return new ApplicationDbContext(optionsBuilder.Options);
        }
    }
}
