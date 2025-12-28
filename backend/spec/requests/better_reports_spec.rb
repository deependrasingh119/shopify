require 'rails_helper'

RSpec.describe "BetterReports", type: :request do
  describe "POST /api/v1/better_reports" do
    context "with valid parameters" do
      it "creates a new BetterReport" do
        post "/api/v1/better_reports", params: { report: { name: "Test Report", report_type: "Sales", schedule: "Daily", recipients: "test@example.com" } }
        expect(response).to have_http_status(:created)
        expect(BetterReport.count).to eq(1)
        expect(BetterReport.last.name).to eq("Test Report")
      end
    end

    context "with invalid parameters" do
      it "does not create a new BetterReport" do
        post "/api/v1/better_reports", params: { report: { name: "", report_type: "", schedule: "", recipients: "" } }
        expect(response).to have_http_status(:unprocessable_entity)
        expect(BetterReport.count).to eq(0)
      end
    end
  end
end
