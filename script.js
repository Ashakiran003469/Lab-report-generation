(() => {
    const symptomList = [
      "Fever",
      "Cough",
      "Headache",
      "Fatigue",
      "Sore throat",
      "Shortness of breath",
      "Chest pain",
      "Runny nose",
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Muscle pain",
      "Loss of taste or smell",
      "Dizziness",
      "Sweating"
    ];
  
    // Disease data map: Each disease links to symptom sets, primary treatment, suggestions, medicines, lab tests
    const diseasesData = [
      {
        name: "Common Cold",
        symptoms: ["Cough", "Runny nose", "Sore throat", "Fever"],
        treatment: "Rest, hydration, and over-the-counter cold remedies.",
        suggestions: "Avoid cold weather and contaminated environments. Maintain good hygiene.",
        medicines: ["Paracetamol", "Antihistamines", "Decongestants"],
        labTests: ["Complete Blood Count (CBC) if symptoms persist"]
      },
      {
        name: "Influenza (Flu)",
        symptoms: ["Fever", "Cough", "Muscle pain", "Fatigue", "Headache", "Sore throat"],
        treatment: "Antiviral medications and supportive care.",
        suggestions: "Isolate to prevent spread and rest adequately.",
        medicines: ["Oseltamivir", "Paracetamol", "Ibuprofen"],
        labTests: ["Rapid Influenza Diagnostic Test (RIDT)"]
      },
      {
        name: "COVID-19",
        symptoms: ["Fever", "Cough", "Shortness of breath", "Loss of taste or smell", "Fatigue"],
        treatment: "Follow medical advice; oxygen therapy if needed.",
        suggestions: "Self-quarantine, wear masks, maintain hygiene.",
        medicines: ["Paracetamol", "Supplemental oxygen if severe"],
        labTests: ["RT-PCR Test", "Chest X-ray"]
      },
      {
        name: "Gastroenteritis",
        symptoms: ["Nausea", "Vomiting", "Diarrhea", "Fever", "Fatigue"],
        treatment: "Fluid replacement and rest.",
        suggestions: "Avoid contaminated food/water, maintain hydration.",
        medicines: ["ORS solution", "Antiemetic drugs"],
        labTests: ["Stool Culture", "CBC"]
      },
      {
        name: "Migraine",
        symptoms: ["Headache", "Nausea", "Dizziness", "Sweating"],
        treatment: "Pain relief medications and lifestyle changes.",
        suggestions: "Avoid triggers like stress and bright lights.",
        medicines: ["Ibuprofen", "Sumatriptan"],
        labTests: ["Neurological examination if headaches worsen"]
      }
    ];
  
    // Generate symptoms checkboxes dynamically
    const symptomsContainer = document.querySelector('.symptoms-group');
    symptomList.forEach((symptom, i) => {
      const id = 'symptom-' + i;
      const wrapper = document.createElement('div');
      wrapper.classList.add('symptom-checkbox');
      wrapper.innerHTML = `
        <input type="checkbox" id="${id}" name="symptoms" value="${symptom}" />
        <label for="${id}">${symptom}</label>
      `;
      symptomsContainer.appendChild(wrapper);
    });
  
    const form = document.getElementById('symptom-form');
    const resultSection = document.getElementById('result-section');
    const patientInfoDiv = document.getElementById('patient-info');
    const diseaseInfoDiv = document.getElementById('disease-info');
    const treatmentInfoDiv = document.getElementById('treatment-info');
    const suggestionInfoDiv = document.getElementById('suggestion-info');
    const medicineInfoDiv = document.getElementById('medicine-info');
    const labtestInfoDiv = document.getElementById('labtest-info');
    const downloadPdfBtn = document.getElementById('download-pdf-btn');
  
    // Simple disease finder: find disease with highest matching symptoms count with user symptoms
    function findDisease(userSymptoms) {
      let bestMatch = null;
      let maxMatches = 0;
      diseasesData.forEach(disease => {
        const matchedSymptoms = disease.symptoms.filter(s => userSymptoms.includes(s));
        if (matchedSymptoms.length > maxMatches) {
          maxMatches = matchedSymptoms.length;
          bestMatch = disease;
        }
      });
      return bestMatch;
    }
  
    // Event handler for form submit
    form.addEventListener('submit', (e) => {
      e.preventDefault();
  
      // Validate form fields manually for better UX
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
  
      const formData = new FormData(form);
      const name = formData.get('name').trim();
      const age = formData.get('age').trim();
      const weight = formData.get('weight').trim();
      const gender = formData.get('gender');
      const contact = formData.get('contact').trim() || "N/A";
      const date = formData.get('date');
      const symptoms = formData.getAll('symptoms');
  
      if (symptoms.length === 0) {
        alert("Please select at least one symptom.");
        return;
      }
  
      // Find disease based on symptoms
      const disease = findDisease(symptoms);
  
      if (!disease) {
        alert("No matching disease found for selected symptoms. Please consult a doctor.");
        return;
      }
  
      // Fill result sections
      patientInfoDiv.innerHTML = `
        <strong>Patient Details</strong><br>
        Name: ${name}<br>
        Age: ${age} years<br>
        Weight: ${weight} kg<br>
        Gender: ${gender}<br>
        Contact: ${contact}<br>
        Date: ${date}
      `;
  
      diseaseInfoDiv.innerHTML = `<strong>Diagnosed Disease:</strong> ${disease.name}`;
  
      treatmentInfoDiv.innerHTML = `<strong>Primary Treatment:</strong> ${disease.treatment}`;
  
      suggestionInfoDiv.innerHTML = `<strong>Suggestions:</strong> ${disease.suggestions}`;
  
      medicineInfoDiv.innerHTML = `<strong>Recommended Medicines:</strong> <ul class="med-list">${disease.medicines.map(med => `<li>${med}</li>`).join('')}</ul>`;
  
      labtestInfoDiv.innerHTML = `<strong>Recommended Laboratory Tests:</strong> <ul class="test-list">${disease.labTests.map(test => `<li>${test}</li>`).join('')}</ul>`;
  
      // Show result section
      resultSection.style.display = 'block';
  
      // Scroll to result
      resultSection.scrollIntoView({ behavior: 'smooth' });
    });
  
    // PDF generation
    downloadPdfBtn.addEventListener('click', () => {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
  
      const marginLeft = 20;
      let y = 20;
  
      // Title
      doc.setFontSize(22);
      doc.setTextColor("#065f46");
      doc.text("Lab Report Automation", marginLeft, y);
      y += 12;
  
      doc.setDrawColor("#10b981");
      doc.setLineWidth(1);
      doc.line(marginLeft, y, 190, y);
      y += 14;
  
      // Patient info
      doc.setFontSize(14);
      doc.setTextColor("#374151");
      doc.setFont("helvetica", "bold");
      doc.text("Patient Details", marginLeft, y);
      y += 8;
      doc.setFont("helvetica", "normal");
  
      const patientText = patientInfoDiv.textContent.trim().split("\n");
      patientText.forEach(line => {
        // Wrap text if too long
        let textLines = doc.splitTextToSize(line.trim(), 170);
        doc.text(textLines, marginLeft, y);
        y += textLines.length * 7;
      });
  
      y += 8;
  
      // Disease info
      doc.setFont("helvetica", "bold");
      doc.text("Diagnosed Disease:", marginLeft, y);
      doc.setFont("helvetica", "normal");
      doc.text(diseaseInfoDiv.textContent.replace("Diagnosed Disease:", "").trim(), marginLeft + 55, y);
      y += 12;
  
      // Treatment
      doc.setFont("helvetica", "bold");
      doc.text("Primary Treatment:", marginLeft, y);
      doc.setFont("helvetica", "normal");
      let treatmentLines = doc.splitTextToSize(treatmentInfoDiv.textContent.replace("Primary Treatment:", "").trim(), 170);
      doc.text(treatmentLines, marginLeft + 60, y);
      y += treatmentLines.length * 7 + 6;
  
      // Suggestions
      doc.setFont("helvetica", "bold");
      doc.text("Suggestions:", marginLeft, y);
      doc.setFont("helvetica", "normal");
      let suggestionsLines = doc.splitTextToSize(suggestionInfoDiv.textContent.replace("Suggestions:", "").trim(), 170);
      doc.text(suggestionsLines, marginLeft + 40, y);
      y += suggestionsLines.length * 7 + 6;
  
      // Medicines
      doc.setFont("helvetica", "bold");
      doc.text("Recommended Medicines:", marginLeft, y);
      y += 8;
      doc.setFont("helvetica", "normal");
      const medItems = Array.from(medicineInfoDiv.querySelectorAll('li')).map(li => "• " + li.textContent.trim());
      medItems.forEach(medLine => {
        let mLines = doc.splitTextToSize(medLine, 180);
        doc.text(mLines, marginLeft + 10, y);
        y += mLines.length * 7;
      });
  
      y += 6;
  
      // Lab Tests
      doc.setFont("helvetica", "bold");
      doc.text("Recommended Laboratory Tests:", marginLeft, y);
      y += 8;
      doc.setFont("helvetica", "normal");
      const testItems = Array.from(labtestInfoDiv.querySelectorAll('li')).map(li => "• " + li.textContent.trim());
      testItems.forEach(testLine => {
        let tLines = doc.splitTextToSize(testLine, 180);
        doc.text(tLines, marginLeft + 10, y);
        y += tLines.length * 7;
      });
  
      y += 12;
  
      doc.setFontSize(10);
      doc.setTextColor("#9ca3af");
      doc.text("Generated by Lab Report Automization System", marginLeft, 290);
  
      // Save
      doc.save("lab-report.pdf");
    });
  })();
  