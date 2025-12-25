var changeImage = document.getElementById("imageInput");
var addContactBtn = document.getElementById("add-contact");
var layerContact = document.getElementById("layer-contact");
var closeContact = document.getElementById("close-contact");
var cancelContact = document.getElementById("cancel-contact");

var contactImg = document.getElementById("contact-img");
var fullName = document.getElementById("full-name");
var phoneNumber = document.getElementById("phone-number");
var emailAddress = document.getElementById("email-add");
var contactAddress = document.getElementById("address");
var selectGroup = document.getElementById("select-g");
var contactNotes = document.getElementById("contact-notes");
var searchContact = document.getElementById("contact-search");
var favorite = document.getElementById("check-fav");
var emerge = document.getElementById("check-emerg");
var favBox = document.getElementById("favorite-items");
var emergeBox = document.getElementById("emerges-items");

var allContacts = [];
if (localStorage.getItem("all") != null) {
    allContacts = JSON.parse(localStorage.getItem("all"));
    displayContacts();
    displayFavorites();
    displayEmergency();
}


function addNewContacts() {
    if (validName() && validPhone() && validEmail()) {

        if (isPhoneDuplicate(phoneNumber.value)) {
            Swal.fire({
                icon: "warning",
                title: "Duplicate Phone Number",
                text: "This phone number already exists in your contacts!",
            });
            return;
        }

        var contact = {
            Img: contactImg.files[0]?.name || null,
            Name: fullName.value.trim(),
            Phone: phoneNumber.value,
            Email: emailAddress.value,
            Address: contactAddress.value,
            Group: selectGroup.value,
            Notes: contactNotes.value,
            Fav: favorite.checked,
            Emerge: emerge.checked
        };

        allContacts.push(contact);
        localStorage.setItem("all", JSON.stringify(allContacts));
        clearInputs();
        displayContacts();
        displayFavorites();
        displayEmergency();
        layerContact.classList.add("d-none");
        Swal.fire({
            title: "Added!",
            icon: "success",
            draggable: true
        });
    } else {
        Swal.fire({
            icon: "error",
            title: "Invalid Data.",
            text: "Please fix the highlighted inputs",
        });
    }
}

function clearInputs() {
    contactImg.value = "";
    fullName.value = "";
    phoneNumber.value = "";
    emailAddress.value = "";
    contactAddress.value = "";
    selectGroup.value = "";
    contactNotes.value = "";
    favorite.checked = false;
    emerge.checked = false;
}


function getInitials(name) {
  var parts = name.trim().split(" ");
  var firstInitial = parts[0].charAt(0).toUpperCase();
  var secondInitial = parts[1] ? parts[1].charAt(0).toUpperCase() : '';
    return firstInitial + secondInitial;
}

function displayContacts() {
    var term = searchContact.value;
    var catona = "";

    for (var i = 0; i < allContacts.length; i++) {
        if (
            allContacts[i].Name.toLowerCase().includes(term.toLowerCase()) ||
            allContacts[i].Phone.includes(term) ||
            allContacts[i].Email.toLowerCase().includes(term.toLowerCase())
        ) {
            var initials = getInitials(allContacts[i].Name);
            var imgHtml = allContacts[i].Img
                ? `<figure class="contact-photo"><img src="./imgs/${allContacts[i].Img}" class="w-100" /></figure>`
                : `<div class="contact-initials rounded-circle d-flex align-items-center justify-content-center">${initials}</div>`;

            catona += `
            <div class="col col-12 col-sm-6 mt-2">
                <div class="inner bg-white rounded-4 inner-card">
                    <div class="p-4">
                        <div id="image-replaced" class="d-flex gap-3">
                            ${imgHtml}
                            <div>
                                <h3 class="contact-name fw-bold">${allContacts[i].Name}</h3>
                                <div class="contact-phone d-flex">
                                    <span class="phone-icon me-1"><i class="fa-solid fa-phone fa-2xs"></i></span>
                                    <span class="text-muted">${allContacts[i].Phone}</span>
                                </div>
                            </div>
                        </div>
                        <ul class="list-unstyled">
                            <li class="mb-2">
                                <span class="contact-mail me-2"><i class="fa-solid fa-envelope fa-2xs"></i></span>
                                <span class="text-muted gmail-name">${allContacts[i].Email}</span>
                            </li>
                            <li>
                                <span class="contact-location me-2"><i class="fa-solid fa-location-dot fa-2xs"></i></span>
                                <span class="text-muted location-name">${allContacts[i].Address}</span>
                            </li>
                        </ul>
                        <span id="select-item" class="group-selected ${allContacts[i].Group !== 'Select a group' ? '' : 'd-none'}">${allContacts[i].Group}</span>
                        <span class="purpose d-none"><i class="fa-solid fa-heart-pulse me-1"></i>Emergency</span>
                    </div>
                    <div class="footer-card py-2 px-4 border-top border-light-subtle d-flex align-items-center justify-content-between rounded-bottom-4">
                        <div>
                            <button class="phone-btn"><i class="fa-solid fa-phone fa-xs"></i></button>
                            <button class="mail-btn"><i class="fa-solid fa-envelope fa-xs"></i></button>
                        </div>
                        <div class="d-flex">
                            <button id="star-added" class="star-color"><i class="fa-regular fa-star fa-xs"></i></button>
                            <button id="star-added2" class="star-added1 d-none"><i class="fa-solid fa-star fa-xs"></i></button>
                            <button id="em-added" class="heart-color"><i class="fa-regular fa-heart fa-xs"></i></button>
                            <button id="em-added2" class="heart-color1 d-none"><i class="fa-solid fa-heart-pulse fa-xs"></i></button>
                            <button id="setUpdate" onclick="setUpdateContact(${i})" class="pen-color"><i class="fa-solid fa-pen fa-xs"></i></button>
                            <button onclick="deleteContact(${i})" class="delete-color"><i class="fa-solid fa-trash fa-xs"></i></button>
                        </div>
                    </div>
                </div>
            </div>`;
        }
    }

    document.getElementById("exist-contacts").innerHTML = catona || `<div class="no-contacts  h-100 d-flex flex-column align-items-center justify-content-center py-5">
                <div class="nocont-icon d-flex align-items-center justify-content-center mb-2">
                 <i class="fa-solid fa-address-book fa-xl"></i>

                </div>
                <h6 class=" mb-1 clickAdd1">No contacts found</h6>
                <p class="clickAdd ">Click "Add Contact" to get started</p>

            </div>
     ` ;
    document.getElementById("cont-number").innerHTML = `Manage and organize your ${allContacts.length} contacts`;
    document.getElementById("total-cont").innerHTML = allContacts.length;
}


function deleteContact(index) {
    Swal.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete this contact? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            allContacts.splice(index, 1);
            localStorage.setItem("all", JSON.stringify(allContacts));
            displayContacts();
            displayFavorites();
            displayEmergency();
            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success"
            });
        }
    });
}


var currentIndex;
function setUpdateContact(ind) {
    currentIndex = ind;
    layerContact.classList.remove("d-none");
    fullName.value = allContacts[ind].Name;
    phoneNumber.value = allContacts[ind].Phone;
    emailAddress.value = allContacts[ind].Email;
    contactAddress.value = allContacts[ind].Address;
    selectGroup.value = allContacts[ind].Group;
    contactNotes.value = allContacts[ind].Notes;
    document.getElementById("ubdate-cont").classList.replace("d-none", "d-block");
    document.getElementById("save-cont").classList.replace("d-block", "d-none");
}

function updateContact() {
    var contact = {
        Img: contactImg.files[0]?.name || allContacts[currentIndex].Img,
        Name: fullName.value.trim(),
        Phone: phoneNumber.value,
        Email: emailAddress.value,
        Address: contactAddress.value,
        Group: selectGroup.value,
        Notes: contactNotes.value,
        Fav: favorite.checked,
        Emerge: emerge.checked
    };

    allContacts.splice(currentIndex, 1, contact);
    localStorage.setItem("all", JSON.stringify(allContacts));
    clearInputs();
    displayContacts();
    displayFavorites();
    displayEmergency();

    document.getElementById("ubdate-cont").classList.replace("d-block", "d-none");
    document.getElementById("save-cont").classList.replace("d-none", "d-block");
    layerContact.classList.add("d-none");
    Swal.fire({
        title: "Updated!",
        icon: "success",
        draggable: true
    });
}


function displayFavorites() {
    var box = "";
    var favCount = 0;

    for (var i = 0; i < allContacts.length; i++) {
        if (allContacts[i].Fav) {
            var firstLetter = allContacts[i].Name.charAt(0).toUpperCase();
            box += `
            <div class="favorite-card d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center gap-3">
                    <div class="fav-avatar">${firstLetter}</div>
                    <div>
                        <h6 class="mb-0 fw-bold">${allContacts[i].Name}</h6>
                        <small class="text-muted">${allContacts[i].Phone}</small>
                    </div>
                </div>
                <button class="fav-call-btn">
                    <i class="fa-solid fa-phone"></i>
                </button>
            </div>`;
            favCount++;
        }
    }

    favBox.innerHTML = favCount === 0 ? `<p class="p-4">No favorites yet</p>` : box ;
    document.getElementById("favorite-count").innerHTML = favCount;
}


function displayEmergency() {
    var box2 = "";
    var emCount = 0;
    

    for (var i = 0; i < allContacts.length; i++) {
        if (allContacts[i].Emerge) {
            var firstLetter = allContacts[i].Name.charAt(0).toUpperCase();
            box2 += `
            <div class="emerge-card d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center gap-3">
                    <div class="emerge-avatar">${firstLetter}</div>
                    <div>
                        <h6 class="mb-0 fw-bold">${allContacts[i].Name}</h6>
                        <small class="text-muted">${allContacts[i].Phone}</small>
                    </div>
                </div>
                <button class="emerge-call-btn">
                    <i class="fa-solid fa-phone"></i>
                </button>
            </div>`;
            emCount++;
        }
    }

    emergeBox.innerHTML = emCount === 0 ? `<p class="p-4">No emergency contacts</p>` : box2;
    document.getElementById("emerge-count").innerHTML = emCount;
}


function changePhoto() {
    contactImg.click();
}

addContactBtn.addEventListener("click", function () {
    layerContact.classList.remove("d-none");
});

closeContact.addEventListener("click", function () {
    layerContact.classList.add("d-none");
});

cancelContact.addEventListener("click", function () {
    layerContact.classList.add("d-none");
});


function validName() {
    var regex = /^[A-Z][a-z]+(\s[A-Z][a-z]+)?$/;

    if (fullName.value === "") {
        document.getElementById("validName").classList.replace("d-block", "d-none");
    } else if (regex.test(fullName.value)) {
        document.getElementById("validName").classList.replace("d-block", "d-none");
        return true;
    } else {
        document.getElementById("validName").classList.replace("d-none", "d-block");
        return false;
    }
}

function isPhoneDuplicate(phone) {
    for (var i = 0; i < allContacts.length; i++) {
        if (allContacts[i].Phone === phone) return true;
    }
    return false;
}

function validPhone() {
    var regex = /^(010|011|012|015)[0-9]{8}$/;

    if (phoneNumber.value === "") {
        document.getElementById("validNumb").classList.replace("d-block", "d-none");
    } else if (regex.test(phoneNumber.value)) {
        document.getElementById("validNumb").classList.replace("d-block", "d-none");
        return true;
    } else {
        document.getElementById("validNumb").classList.replace("d-none", "d-block");
        return false;
    }
}

function validEmail() {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailAddress.value === "") {
        document.getElementById("validEmail").classList.replace("d-block", "d-none");
    } else if (regex.test(emailAddress.value)) {
        document.getElementById("validEmail").classList.replace("d-block", "d-none");
        return true;
    } else {
        document.getElementById("validEmail").classList.replace("d-none", "d-block");
        return false;
    }
}



