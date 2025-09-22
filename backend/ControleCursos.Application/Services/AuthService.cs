using System;
using System.Threading.Tasks;
using ControleCursos.Application.Dtos;
using ControleCursos.Domain.Entities;
using ControleCursos.Domain.Interfaces;
using Microsoft.AspNetCore.Identity;

namespace ControleCursos.Application.Services
{
    public class AuthService
    {
        private readonly UserManager<User> _userManager;
        private readonly IJwtService _jwtService;

        public AuthService(UserManager<User> userManager, IJwtService jwtService)
        {
            _userManager = userManager;
            _jwtService = jwtService;
        }

        public async Task<string> RegisterUserAsync(UserDto userDto, string password)
        {
            var user = new User
            {
                UserName = userDto.UserName,
                Email = userDto.Email
            };

            var result = await _userManager.CreateAsync(user, password);
            if (result.Succeeded)
            {
                return await _jwtService.GenerateTokenAsync(user);
            }

            throw new Exception("User registration failed: " + string.Join(", ", result.Errors));
        }

        public async Task<string> LoginUserAsync(string userName, string password)
        {
            var user = await _userManager.FindByNameAsync(userName);
            if (user == null || !await _userManager.CheckPasswordAsync(user, password))
            {
                throw new Exception("Invalid username or password.");
            }

            return await _jwtService.GenerateTokenAsync(user);
        }
    }
}