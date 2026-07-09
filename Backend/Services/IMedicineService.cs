using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Backend.Models;

namespace Backend.Services;

public interface IMedicineService
{
    Task<List<Medicine>> GetAllMedicinesAsync();
    Task AddMedicineAsync(Medicine medicine);
}
