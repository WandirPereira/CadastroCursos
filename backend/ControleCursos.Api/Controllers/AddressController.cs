using Microsoft.AspNetCore.Mvc;
using ControleCursos.Application.Dtos;
using ControleCursos.Application.Services;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ControleCursos.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AddressController : ControllerBase
    {
        private readonly IAddressService _addressService;

        public AddressController(IAddressService addressService)
        {
            _addressService = addressService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<AddressDto>>> GetAddresses()
        {
            var addresses = await _addressService.GetAllAddressesAsync();
            return Ok(addresses);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<AddressDto>> GetAddress(int id)
        {
            var address = await _addressService.GetAddressByIdAsync(id);
            if (address == null)
            {
                return NotFound();
            }
            return Ok(address);
        }

        [HttpPost]
        public async Task<ActionResult<AddressDto>> CreateAddress(AddressDto addressDto)
        {
            var createdAddress = await _addressService.CreateAddressAsync(addressDto);
            return CreatedAtAction(nameof(GetAddress), new { id = createdAddress.Id }, createdAddress);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAddress(int id, AddressDto addressDto)
        {
            if (id != addressDto.Id)
            {
                return BadRequest();
            }

            await _addressService.UpdateAddressAsync(addressDto);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAddress(int id)
        {
            await _addressService.DeleteAddressAsync(id);
            return NoContent();
        }
    }
}