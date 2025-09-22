using AutoMapper;
using ControleCursos.Application.Dtos;
using ControleCursos.Domain.Entities;

namespace ControleCursos.Infrastructure.Mapping
{
    public class AutoMapperProfile : Profile
    {
        public AutoMapperProfile()
        {
            CreateMap<User, UserDto>().ReverseMap();
            CreateMap<Address, AddressDto>().ReverseMap();
            CreateMap<Course, CourseDto>().ReverseMap();
        }
    }
}