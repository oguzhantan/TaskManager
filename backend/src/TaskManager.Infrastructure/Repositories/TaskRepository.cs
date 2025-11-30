using TaskManager.Domain.Entities;
using TaskManager.Domain.Enums;
using TaskManager.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManager.Infrastructure.Repositories
{
    public class TaskRepository : ITaskRepository
    {
        private readonly ApplicationDbContext _context;

        public TaskRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public Task<List<TaskItem>> GetByStateAsync(TaskState state)
            => _context.Tasks.Where(t => t.State == state).ToListAsync();
        public async Task<List<TaskItem>> GetByDueDateAsync(DateTime dueDate)
            => await _context.Tasks.Where(t => t.DueDate.Date == dueDate.Date).ToListAsync();
        public Task<List<TaskItem>> GetAllAsync()
            => _context.Tasks.ToListAsync();

        public Task<TaskItem?> GetByIdAsync(int id)
            => _context.Tasks.FirstOrDefaultAsync(t => t.Id == id);

        public async Task<TaskItem> AddAsync(TaskItem task)
        {
            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();
            return task;
        }

        public async Task UpdateAsync(TaskItem task)
        {
            _context.Tasks.Update(task);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(TaskItem task)
        {
            _context.Tasks.Remove(task);
            await _context.SaveChangesAsync();
        }

        
    }
}
