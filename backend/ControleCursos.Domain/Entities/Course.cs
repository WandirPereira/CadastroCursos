using System;

namespace ControleCursos.Domain.Entities
{
    public class Course : BaseEntity
    {
        public string CourseName { get; set; }
        public string CourseDescription { get; set; }
        public string CourseLink { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }

        public Course()
        {
            CreatedAt = DateTime.UtcNow;
            UpdatedAt = DateTime.UtcNow;
        }

        public void Update()
        {
            UpdatedAt = DateTime.UtcNow;
        }
    }
}