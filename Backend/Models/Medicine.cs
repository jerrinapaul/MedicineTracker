using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace Backend.Models;

public class Medicine
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Medicine name is required.")]
    [MinLength(1)]
    public string FullName { get; set; } = string.Empty;

    public string Notes { get; set; } = string.Empty;

    [Required(ErrorMessage = "Expiry Date is required.")]
    public DateTime ExpiryDate { get; set; }

    [Range(1, int.MaxValue, ErrorMessage = "Quantity must be greater than 0.")]
    public int Quantity { get; set; }

    [Range(0.01, double.MaxValue, ErrorMessage = "Price must be greater than 0.")]
    public decimal Price { get; set; }

    [Required(ErrorMessage = "Brand is required.")]
    public string Brand { get; set; } = string.Empty;
}