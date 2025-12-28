class BetterReport < ApplicationRecord
  validates :name, presence: true
  validates :report_type, presence: true
  validates :schedule, presence: true
  validates :recipients, presence: true
end
