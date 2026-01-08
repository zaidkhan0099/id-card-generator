function generateCard() {
    // Get values
    let name = document.getElementById('name').value;
    let idno = document.getElementById('idno').value;
    let branch = document.getElementById('branch').value;
    let course = document.getElementById('course').value;
    let role = document.getElementById('role').value;
    let phone = document.getElementById('phone').value;
    let email = document.getElementById('email').value;
    let blood = document.getElementById('blood').value;
    let photo = document.getElementById('photo').files[0];
    let card = document.getElementById('card');

   
    if (!name || !idno || !branch || !course) {
        alert("Please fill in all required fields (Name, ID, Branch, Course).");
        return;
    }

    
    document.getElementById('card-name').innerText = name;
    document.getElementById('card-id').innerText = idno;
    document.getElementById('card-branch').innerText = branch;
    document.getElementById('card-course').innerText = course;
    document.getElementById('card-role').innerText = role;
    document.getElementById('card-phone').innerText = phone;
    document.getElementById('card-email').innerText = email;
    document.getElementById('card-blood').innerText = blood;


    if (photo) {
        document.getElementById('card-img').src = URL.createObjectURL(photo);
    } else {
       
        document.getElementById('card-img').src = "https://via.placeholder.com/110x130?text=Photo";
    }

    
    card.style.display = "block";

    
}
