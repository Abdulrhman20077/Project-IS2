public class MedicineResult
{
    public string MedicineName { get; set; } = string.Empty;
    public string PharmacyName { get; set; } = string.Empty;
    public string Location { get; set; } = string.Empty;
    public int Quantity { get; set; } // الأرقام لا تعطي تحذيراً لأن قيمتها الافتراضية 0
    public string PhoneNumber { get; set; } = string.Empty;
}