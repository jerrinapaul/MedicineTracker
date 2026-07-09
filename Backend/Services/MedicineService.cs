using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Text.Json;
using Backend.Models;

namespace Backend.Services;

public class MedicineService : IMedicineService
{
    private readonly string _filePath ; // Path to the JSON file for storing medicines
    public MedicineService(IWebHostEnvironment webHostEnvironment)
    {
        //_filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "medicines.json");
        _filePath = Path.Combine(webHostEnvironment.ContentRootPath, "Data", "medicines.json");
    }

    public async Task<List<Medicine>> GetAllMedicinesAsync()
    {
        // Implementation for retrieving all medicines from the database
        if(!File.Exists(_filePath))
        {
            Console.WriteLine("File does not exist!");
            return new List<Medicine>();
        }
        var jsonData = await File.ReadAllTextAsync(_filePath);
        
        var medicines = JsonSerializer.Deserialize<List<Medicine>>(
                        jsonData,
                        new JsonSerializerOptions
                        {
                            PropertyNameCaseInsensitive = true
                        });
        
        return medicines ?? new List<Medicine>();
    }   

    public async Task AddMedicineAsync(Medicine medicine)
    {
        // Implementation for adding a new medicine to the database
        var medicines = await GetAllMedicinesAsync();
        medicine.Id = medicines.Any()
            ? medicines.Max(x => x.Id) + 1
            : 1;
        medicines.Add(medicine);
        var jsonData = JsonSerializer.Serialize(
            medicines,
            new JsonSerializerOptions
            {
                WriteIndented = true
            });
        await File.WriteAllTextAsync(_filePath, jsonData);
    }
}
