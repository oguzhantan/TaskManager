
using TaskManager.Application.DTOs;
using TaskManager.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManager.Application.Mapping
{
    public static class TaskMapper
    {
        public static TaskItem ToEntity(this TaskCreateDto dto)
        {
            return new TaskItem
            {
                Title = dto.Title,
                Description = dto.Description,
                DueDate = dto.DueDate,
                State = dto.State,
                CreatedAt = DateTime.UtcNow
            };
        }

        public static void MapToExisting(this TaskUpdateDto dto, TaskItem entity)
        {
            entity.Title = dto.Title;
            entity.Description = dto.Description;
            entity.DueDate = dto.DueDate;
            entity.State = dto.State;
            entity.UpdatedAt = DateTime.UtcNow;
        }
    }
}
