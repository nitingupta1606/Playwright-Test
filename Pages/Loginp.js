class loginpa
{

    constructor(page)
    
    {

        this.page= page
        this.username="//*[@name='email1']"
        this.password="//*[@name='password1']"
        this.loginbutton="//*[@type='submit']"

    }

    async logintoapplication()
    {

       await this.page.fill(this.username,"abc")

       await this.page.fill(this.password,"1234")

       await this.page.click(this.loginbutton)

    }

}

module.exports =loginpa;