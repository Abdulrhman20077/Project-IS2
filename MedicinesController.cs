using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using DawaakProject.Controllers;
using System.Collections.Generic;
using System;

namespace DawaakProject.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MedicinesController : ControllerBase
    {
        // تم استبدال الاسم بـ . للإشارة للسيرفر المحلي، وتأكد من اسم قاعدة البيانات
        private string connectionString = "Server=.;Database=DawaakDB;Trusted_Connection=True;TrustServerCertificate=True;";

        [HttpGet("search")]
        public IActionResult SearchMedicines([FromQuery] string? name = "")
        {
            List<MedicineResult> results = new List<MedicineResult>();

            try
            {
                using (SqlConnection conn = new SqlConnection(connectionString))
                {
                    // التعديلات هنا: أضفنا M.Price و P.City وقمنا بتغيير P.PhoneNumber إلى P.Phone ليتطابق مع SQL
                    string sql = @"
                        SELECT M.TradeName, M.Price, P.Name AS PharmacyName, P.Address, P.City, I.Quantity, P.Phone
                        FROM Inventory I 
                        JOIN Medicines M ON I.MedicineID = M.MedicineID 
                        JOIN Pharmacies P ON I.PharmacyID = P.PharmacyID 
                        WHERE (M.TradeName LIKE @medName OR @medName = '%%') 
                        AND I.Quantity > 0";

                    SqlCommand cmd = new SqlCommand(sql, conn);
                    // التعامل مع الاسم إذا كان فارغاً لجلب كل الأدوية
                    cmd.Parameters.AddWithValue("@medName", "%" + (name ?? "") + "%");

                    conn.Open();
                    using (SqlDataReader rdr = cmd.ExecuteReader())
                    {
                        while (rdr.Read())
                        {
                            results.Add(new MedicineResult
                            {
                                // استخدام التحقق من null لتجنب الـ Errors
                                MedicineName = rdr["TradeName"]?.ToString() ?? "",
                                Price = rdr["Price"] != DBNull.Value ? Convert.ToDecimal(rdr["Price"]) : 0,
                                PharmacyName = rdr["PharmacyName"]?.ToString() ?? "",
                                Location = rdr["Address"]?.ToString() ?? "",
                                City = rdr["City"]?.ToString() ?? "",
                                Quantity = rdr["Quantity"] != DBNull.Value ? Convert.ToInt32(rdr["Quantity"]) : 0,
                                PhoneNumber = rdr["Phone"]?.ToString() ?? ""
                            });
                        }
                    }
                }
                return Ok(results);
            }
            catch (Exception ex)
            {
                // إضافة معالجة للأخطاء لإعلامك إذا فشل الاتصال بقاعدة البيانات
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
}