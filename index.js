
// Script to automatically update resume on Naukri.com
// Note: This is a basic implementation and may need adjustments based on Naukri's current UI/structure

const puppeteer = require('puppeteer');

async function updateNaukriResume() {
  try {
    // Launch browser
    const browser = await puppeteer.launch({
      headless: false // Set to true for background execution
    });
    
    const page = await browser.newPage();
    
    // Go to Naukri login page
    await page.goto('https://www.naukri.com/nlogin/login');
    
    // Login credentials - replace with your actual credentials
    const username = '@gmail.com';
    const password = '@';
    
    // Login
    await page.type('#usernameField', username);
    await page.type('#passwordField', password);
    await page.click('.btn-primary');
  // click on Loing button this is a css ` waves-effect waves-light btn-large btn-block btn-bold blue-btn textTransform`
// 


  // await page.type('.waves-effect.waves-light.btn-large.btn-block.btn-bold.blue-btn.textTransform', 'Login');

    // Wait for login to complete
    await page.waitForNavigation();
    
    // Go to profile page
    await page.goto('https://www.naukri.com/mnjuser/profile');
    
    // Click on update resume button
    // Note: Selector may need to be updated based on current Naukri UI
    await page.click('#attachCV');
    
    // Upload resume file - replace path with your resume location
    const resumePath = './Resume.pdf';
    const uploadInput = await page.$('input[type="file"]');
    await uploadInput.uploadFile(resumePath);
    
    // Wait for upload to complete
    await page.waitForTimeout(5000);
    
    // Close browser
    await browser.close();
    
    console.log('Resume updated successfully!');
    
  } catch (error) {
    console.error('Error updating resume:', error);
  }
}

// Function to schedule daily updates
function scheduleResumeUpdate() {
  // Update resume immediately
  updateNaukriResume();
  
  // Schedule daily updates
  setInterval(() => {
    updateNaukriResume();
  }, 24 * 60 * 60 * 1000); // Run every 24 hours
}

// Start the automation
scheduleResumeUpdate();