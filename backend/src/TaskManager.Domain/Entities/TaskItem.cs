using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Domain.Enums;


namespace TaskManager.Domain.Entities
{
    public class TaskItem
    {
        public int Id { get; set; }              // Primary Key
        public string Title { get; set; }        // Görev başlığı
        public string Description { get; set; }  // Görev açıklaması
        public TaskState State { get; set; } = TaskState.ToDo;  // ToDo / InProgress / Done
        public DateTime DueDate { get; set; }    // Bitiş tarihi
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow; // Oluşturulma zamanı
        public DateTime? UpdatedAt { get; set; }
    }
}
