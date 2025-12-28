Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  post "/login", to: "sessions#create"

  # Defines the root path route ("/")
  # root "posts#index"

  namespace :api do
    namespace :v1 do
      resources :better_reports, only: [:index, :create] do
        collection do
          post :generate_report
        end
      end
    end
  end
end
