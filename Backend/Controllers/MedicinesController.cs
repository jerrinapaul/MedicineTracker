using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MedicinesController : ControllerBase
{
    public readonly IMedicineService _medicineService;

    public MedicinesController(IMedicineService medicineService)
    {
        _medicineService = medicineService;
    }

    [HttpGet]
    public async Task<ActionResult<List<Medicine>>> GetAllMedicines()
    {
        var medicines = await _medicineService.GetAllMedicinesAsync();
        return Ok(medicines);
    }

    [HttpPost]
    public async Task<ActionResult> AddMedicine([FromBody] Medicine medicine)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        await _medicineService.AddMedicineAsync(medicine);

         return CreatedAtAction(
        nameof(GetAllMedicines),
        new { id = medicine.Id },
        medicine);
    }
}
