using Microsoft.AspNetCore.Mvc;
using ControleCursos.Application.Dtos;
using ControleCursos.Application.Services;
using System.Threading.Tasks;

namespace ControleCursos.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(UserDto userDto)
        {
            var result = await _userService.RegisterUserAsync(userDto);
            if (result.Success)
            {
                return CreatedAtAction(nameof(GetUserById), new { id = result.User.Id }, result.User);
            }
            return BadRequest(result.Errors);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await _userService.GetUserByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllUsersAsync();
            return Ok(users);
        }
    }
}