class CreateBetterReports < ActiveRecord::Migration[7.0]
  def change
    create_table :better_reports do |t|
      t.string :name
      t.string :report_type
      t.string :schedule
      t.text :recipients

      t.timestamps
    end
  end
end
