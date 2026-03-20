class SignupsController < ApplicationController
  def new
    @signup = Signup.new
  end

  def create
    @signup = Signup.new(signup_params)
    
    if @signup.save
      # If the save is successful, send them to the thanks page
      redirect_to pages_thanks_path
    else
      # If it fails (e.g., missing email), reload the form
      render :new, status: :unprocessable_entity
    end
  end

  private
  def signup_params
    params.require(:signup).permit(:firstname, :email)
  end
end
