Rails.application.routes.draw do
  root "pages#home"
  
  # This line is what magically creates the 'pages_about_path' helper!
  get "pages/about" 
end