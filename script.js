// ============================
// AUC WEBSITE - JAVASCRIPT
// ============================

// 1. FOOTER YEAR
const footerYear = document.getElementById("footerYear");
if (footerYear) footerYear.textContent = new Date().getFullYear();


// 2. MEMBER SEARCH (only runs if a search box exists in the HTML)
const memberSearch = document.getElementById("memberSearch");
if (memberSearch) {
    memberSearch.addEventListener("input", function () {
        const value = memberSearch.value.toLowerCase();
        document.querySelectorAll(".directory-card").forEach(function (card) {
            const name = card.querySelector("h5").textContent.toLowerCase();
            const box = card.closest(".col-6") || card;
            box.style.display = name.includes(value) ? "" : "none";
        });
    });
}


// ============================
// 3. MEMBER PROFILE DATA
// Replace the placeholder values (age, degree, email, phone, bio)
// with the real details of each member.
// ============================

const DEFAULT_IMG = "images/Kerala Scholar with Ornate Book.png";

function member(name, role, image, address, email, phone, age, degree, bio) {
    return {
        name: name,
        role: role,
        image: image || DEFAULT_IMG,
        address: address + ", Kerala, India",
        email: email,
        phone: phone,
        age: age || "--",
        degree: degree || "Al Abrari",
        bio: bio || ""
    };
}

const members = {
    member1:  member("Ibrahim Al Abrari MFB",   "President",         "images/ibrahim.jpeg",      "Eranakulam",     "ibrahim@example.com",     "+91 98765 00001", "45", "Al Abrari, M.F.B", "President of Abrari Ulama Council, dedicated to Islamic education and community service."),
    member2:  member("Abdul Khadir Al Abrari",  "General Secretary", "images/Khader.jpeg",  "Pathanamthitta", "khadir@example.com",      "+91 98765 00002", "42", "Al Abrari",        "General Secretary of AUC, coordinating activities and strengthening connections among members."),
    member3:  member("Thaqiyudheen Al Abrari",  "Treasurer",         "images/thaqyudeen.jpeg", "Alappuzha",      "thaqiyudheen@example.com","+91 98765 00003", "40", "Al Abrari",        "Treasurer of AUC, managing organizational resources with responsibility."),
    member4:  member("Aliyar Al Abrari",        "Committee Member",  "", "Idukki",         "aliyar@example.com",  "+91 98765 00004"),
    member5:  member("M.Shareef Al Abrari",     "Committee Member",  "", "Kottayam",       "shareef@example.com", "+91 98765 00005"),
    member6:  member("Ashraf Al Abrari",        "Committee Member",  "", "Eranakulam",     "ashraf@example.com",  "+91 98765 00006"),
    member7:  member("Buqari Al Abrari",        "Committee Member",  "", "Trivandrum",     "buqari@example.com",  "+91 98765 00007"),
    member8:  member("Muneeer Al Abrari",       "Committee Member",  "", "Alappuzha",      "muneer@example.com",  "+91 98765 00008"),
    member9:  member("Twaha Al Abrari",         "Committee Member",  "", "Kollam",         "twaha@example.com",   "+91 98765 00009"),
    member10: member("Ajmal Al Abrari",         "Committee Member",  "", "Trissur",        "ajmal@example.com",   "+91 98765 00010"),
    member11: member("Haris Al Abrari",         "Committee Member",  "", "Alappuzha",      "haris@example.com",   "+91 98765 00011"),
    member12: member("Shafi Shahid Al Abrari",  "Committee Member",  "", "Kottayam",       "shafi@example.com",   "+91 98765 00012"),
    member13: member("Mubarak Al Abrari",       "Committee Member",  "", "Eranakulam",     "mubarak@example.com", "+91 98765 00013"),
    member14: member("Unais Al Abrari",         "Committee Member",  "", "Trivandrum",     "unais@example.com",   "+91 98765 00014"),
    member15: member("Ashiq Al Abrari",         "Committee Member",  "images/member-15.jpg", "Kollam", "ashiq@example.com", "+91 98765 00015"),
    member16: member("Badusha Al Abrari",       "Committee Member",  "", "Idukki",         "badusha@example.com", "+91 98765 00016"),
    member17: member("Anvar Al Abrari",         "Committee Member",  "", "Pathanamthitta", "anvar@example.com",   "+91 98765 00017"),
    member18: member("Ajsal Al Abrari",         "Committee Member",  "", "Kannur",         "ajsal@example.com",   "+91 98765 00018")
};


// ============================
// 4. OPEN MEMBER PROFILE POPUP
// ============================

function openProfile(memberId) {

    const m = members[memberId];
    if (!m) return;

    document.getElementById("profileName").textContent = m.name;
    document.getElementById("profileRole").textContent = m.role;
    document.getElementById("profileImage").src = m.image;
    document.getElementById("profileImage").alt = m.name;
    document.getElementById("profileAge").textContent = m.age;
    document.getElementById("profileDegree").textContent = m.degree;
    document.getElementById("profileAddress").textContent = m.address;

    const emailLink = document.getElementById("profileEmail");
    emailLink.textContent = m.email;
    emailLink.href = "mailto:" + m.email;

    const phoneLink = document.getElementById("profilePhone");
    phoneLink.textContent = m.phone;
    phoneLink.href = "tel:" + m.phone.replace(/\s+/g, "");

    document.getElementById("profileBio").textContent =
        m.bio || (m.name + " is a member of Abrari Ulama Council (AUC).");

    bootstrap.Modal.getOrCreateInstance(document.getElementById("memberProfileModal")).show();
}


// ============================
// 5. CONTACT FORM
// ============================

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value;
        const email = document.getElementById("contactEmail").value;
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value;

        if (!name || !email || !subject || !message) {
            alert("Please fill in all fields.");
            return;
        }

        alert("Thank you, " + name + "! Your message has been received.");
        contactForm.reset();
    });
}


// ============================
// 6. GALLERY IMAGE PREVIEW
// ============================

const galleryModalElement = document.getElementById("galleryModal");
if (galleryModalElement) {
    const galleryModal = bootstrap.Modal.getOrCreateInstance(galleryModalElement);
    const preview = document.getElementById("galleryPreviewImage");

    document.querySelectorAll(".gallery-item img").forEach(function (image) {
        image.addEventListener("click", function () {
            preview.src = image.src;
            preview.alt = image.alt;
            galleryModal.show();
        });
    });
}