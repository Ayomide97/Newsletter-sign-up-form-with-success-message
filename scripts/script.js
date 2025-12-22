const userEmail = document.getElementById('email-address')
const subscription = document.querySelector('.subscription-button')
const errorMessage = document.querySelector('.email-error')
const newsletter = document.querySelector('.newsletter-card')
const successCard = document.querySelector('.success-card')
const validEmail = document.querySelector('.email-error')
const confirmation = document.querySelector('.confirmation-message')
const dismissButton = document.getElementById('dismiss')

subscription.addEventListener('click', (event)=>{

 emailValidation(userEmail.value, event);

})

dismissButton.addEventListener('click', (event) =>
{
  newsletterReveal();
})



function emailValidation(email, event)
{

  //regex pattern that matches basic, common email formats
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if(emailPattern.test(email))
  {
    
    newsletter.classList.toggle('hidden');
    successCard.classList.toggle('hidden');
    confirmation.innerHTML = `A confirmation email has been sent to <strong>${email}</strong>. Please open it and click the button inside to confirm your subscription.`

    userEmail.classList.remove('error');
    validEmail.classList.add('hidden')
  }
  else if(!emailPattern.test(email))
  {
 
    event.preventDefault();
    userEmail.classList.add('error');
    validEmail.classList.remove('hidden');
  }

}

function newsletterReveal()
{

  successCard.classList.toggle('hidden');
  newsletter.classList.toggle('hidden');

}



