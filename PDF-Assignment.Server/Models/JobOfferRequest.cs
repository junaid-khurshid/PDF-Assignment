namespace PDF_Assignment.Server.Models
{
    public class JobOfferRequest
    {
        public string CandidateName { get; set; }
        public string EmailAddress { get; set; }
        public string PositionTitle { get; set; }
        public string CompanyName { get; set; }
        public string StartDate { get; set; }
        public string AcceptanceDeadLine { get; set; }
        public string Salary { get; set; }
        public string Location { get; set; }
        public string Schedule { get; set; }
    }
}
