using Microsoft.AspNetCore.Mvc;
using PDF_Assignment.Server.Models;
using PdfSharp;
using TheArtOfDev.HtmlRenderer.PdfSharp;

namespace PDF_Assignment.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PDFGenerationController : ControllerBase
    {
        private readonly IWebHostEnvironment env;

        public PDFGenerationController(IWebHostEnvironment env)
        {
            this.env = env;
        }

        [HttpPost("generateofferletter")]
        public IActionResult GenerateOfferLetterPdf(JobOfferRequest jobOffer)
        {
            string filePath = Path.Combine(env.ContentRootPath, "HtmlHelper", "OfferLetterTemplate.html");

            if (!System.IO.File.Exists(filePath))
            {
                return NotFound($"Template file not found at {filePath}");
            }

            string htmlTemplate = System.IO.File.ReadAllText(filePath);

            string htmlContent = htmlTemplate
                .Replace("{{CandidateName}}", jobOffer.CandidateName)
                .Replace("{{PositionTitle}}", jobOffer.PositionTitle)
                .Replace("{{CompanyName}}", jobOffer.CompanyName)
                .Replace("{{StartDate}}", jobOffer.StartDate.ToString())
                .Replace("{{Salary}}", jobOffer.Salary)
                .Replace("{{Location}}", jobOffer.Location)
                .Replace("{{Schedule}}", jobOffer.Schedule)
                .Replace("{{Deadline}}", jobOffer.AcceptanceDeadLine.ToString());

            var pdf = PdfGenerator.GeneratePdf(htmlContent, PageSize.A4);

            using var stream = new MemoryStream();
            pdf.Save(stream);

            return File(stream.ToArray(), "application/pdf", "OfferLetter.pdf");
        }
    }
}
