function generateCard() {
    // Get values
    let name = document.getElementById('name').value;
    let cnic = document.getElementById('cnic').value;
    let branch = document.getElementById('branch').value;
    let course = document.getElementById('course').value;
    let time = document.getElementById('timing').value;
    // let role = document.getElementById('role').value;
    // let phone = document.getElementById('phone').value;
    let email = document.getElementById('email').value;
    // let blood = document.getElementById('blood').value;
    let photo = document.getElementById('photo').files[0];
    let card = document.getElementById('card');

    if (!name && !cnic && !email && !branch && !course && !time && !photo) {
        sweety('error', 'Missing Information', "Please Fill All The Fields.");
        return;
    }




    if (!name) {
        sweety('error', 'Missing name', "Please Fill Your Name");
        return;
    }


    if (!cnic) {
        sweety('error', 'Missing cnic Number', "Please Enter Your cnic number (CNIC).");
        return;
    }








    if (!branch) {
        sweety('error', 'Missing Branch', "Please select a branch.");
        return;
    }



    if (!course) {
        sweety('error', 'Missing Course', "Please select a course.");
        return;
    }

    if (!time) {
        sweety('error', 'Missing Timing', "Please select a timing.");
        return;
    }

    if (!email) {
        sweety('error', 'Missing Email', "Please Enter Your Email.");
        return;
    }
    if (!photo) {
        sweety('error', 'Missing Photo', "Please upload a photo.");
        return;
    }

    document.getElementById('card-name').innerText = name;
    document.getElementById('card-cnic').innerText = cnic;
    document.getElementById('card-branch').innerText = branch;
    document.getElementById('card-course').innerText = course;
    document.getElementById('card-role').innerText = rollNumGenerator();
    // document.getElementById('card-phone').innerText = phone;
    document.getElementById('card-email').innerText = email;
    document.getElementById('card-time').innerText = time;


    if (photo) {
        document.getElementById('card-img').src = URL.createObjectURL(photo);
    } else {

        document.getElementById('card-img').src = "https://via.placeholder.com/110x130?text=Photo";
    }


    card.style.display = "block";


}



function rollNumGenerator() {
  let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  let rollNum = "";
  for (let i = 0; i < 5; i++) {
    let randomNum = Math.floor(Math.random() * nums.length);

    rollNum += nums[randomNum];
  }

  return rollNum;
}






function sweety(icon, title, text) {
    return Swal.fire({
        icon,
        title,
        text,
    });
}