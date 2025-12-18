package org.example.certificateservice.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import com.lowagie.text.pdf.PdfContentByte;
import com.lowagie.text.Rectangle;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.FileOutputStream;

@Service
public class PdfGenerator {

    public String generateCertificate(String student, String course) {
        try {
            String safeStudent = student.replaceAll("[^a-zA-Z0-9.-]", "_");
            String safeCourse = course.replaceAll("[^a-zA-Z0-9.-]", "_");
            String path = "certificates/" + safeStudent + "_" + safeCourse + ".pdf";
            java.io.File dir = new java.io.File("certificates");
            if (!dir.exists())
                dir.mkdirs();

            Document document = new Document(PageSize.A4, 50, 50, 70, 70); // marges
            PdfWriter writer = PdfWriter.getInstance(document, new FileOutputStream(path));
            document.open();

            // Fond lavande clair
            PdfContentByte canvas = writer.getDirectContentUnder();
            Rectangle rect = new Rectangle(document.getPageSize());
            rect.setBackgroundColor(new Color(230, 230, 250));
            canvas.rectangle(rect);

            // Titre principal centré, bleu, gras
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 28, Color.BLUE);
            Paragraph title = new Paragraph("CERTIFICATE OF COMPLETION", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);

            document.add(Chunk.NEWLINE);
            document.add(Chunk.NEWLINE);

            // Texte étudiant et cours
            Font labelFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16, Color.BLACK);
            Font valueFont = FontFactory.getFont(FontFactory.HELVETICA, 16, Color.DARK_GRAY);

            Paragraph studentParagraph = new Paragraph();
            studentParagraph.add(new Chunk("Student: ", labelFont));
            studentParagraph.add(new Chunk(student, valueFont));
            document.add(studentParagraph);

            Paragraph courseParagraph = new Paragraph();
            courseParagraph.add(new Chunk("Course: ", labelFont));
            courseParagraph.add(new Chunk(course, valueFont));
            document.add(courseParagraph);

            document.add(Chunk.NEWLINE);

            // Texte de remerciement centré
            Font thanksFont = FontFactory.getFont(FontFactory.HELVETICA_OBLIQUE, 14, Color.BLACK);
            Paragraph thanks = new Paragraph(
                    "Thank you for your dedication and hard work.\n" +
                            "We wish you continued success in your learning journey!",
                    thanksFont);
            thanks.setAlignment(Element.ALIGN_CENTER);
            thanks.setSpacingBefore(20);
            thanks.setSpacingAfter(20);
            document.add(thanks);

            // Date en bas à gauche
            Font dateFont = FontFactory.getFont(FontFactory.HELVETICA_OBLIQUE, 12, Color.GRAY);
            Paragraph dateParagraph = new Paragraph("Date: " + new java.util.Date(), dateFont);
            dateParagraph.setAlignment(Element.ALIGN_LEFT);
            document.add(dateParagraph);

            // Signature "eLearning Platform" en bas à droite
            Font signatureFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14, Color.BLUE);
            Paragraph signature = new Paragraph("eLearning Platform", signatureFont);
            signature.setAlignment(Element.ALIGN_RIGHT);
            document.add(signature);

            document.close();
            return path;

        } catch (Exception e) {
            throw new RuntimeException("PDF generation error", e);
        }
    }
}
