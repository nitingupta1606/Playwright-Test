class LoginPage
{

    constructor (page)
    {

        this.page= page
        this.username="//*[@name='email1']"
        this.password="//*[@name='password1']"
        this.loginbutton="//*[@type='submit']"

    }


    async logintoapplication()
    {
        await this.page.fill(this.username,"admin@email.com")
        await this.page.fill(this.password,"admin@123")
        await this.page.click(this.loginbutton)
    }

}

module.exports=LoginPage;