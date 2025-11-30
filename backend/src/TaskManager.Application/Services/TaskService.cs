using TaskManager.Application.DTOs;
using TaskManager.Application.Mapping;
using TaskManager.Domain.Entities;
using TaskManager.Domain.Enums;
using TaskManager.Infrastructure.Repositories;

namespace TaskManager.Application.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _repo;

        public TaskService(ITaskRepository repo)
        {
            _repo = repo;
        }

        public Task<List<TaskItem>> GetAllAsync() => _repo.GetAllAsync();
        public Task<TaskItem?> GetByIdAsync(int id) => _repo.GetByIdAsync(id);
        public Task<List<TaskItem>> GetByStateAsync(TaskState state) => _repo.GetByStateAsync(state);
        public Task<List<TaskItem>> GetByDueDateAsync(DateTime dueDate) => _repo.GetByDueDateAsync(dueDate);

        public Task<TaskItem> CreateAsync(TaskCreateDto dto)
        {
            var entity = dto.ToEntity();
            return _repo.AddAsync(entity);
        }

        public async Task<bool> UpdateAsync(int id, TaskUpdateDto dto)
        {
            var existing = await _repo.GetByIdAsync(id);
            if (existing == null) return false;

            dto.MapToExisting(existing);
            await _repo.UpdateAsync(existing);

            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var existing = await _repo.GetByIdAsync(id);
            if (existing == null) return false;

            await _repo.DeleteAsync(existing);
            return true;
        }
    }
}
