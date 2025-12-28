module Api
  module V1
    class BetterReportsController < ApplicationController
      def index
        render json: { message: "BetterReports API v1" }
      end

      def create
        report = BetterReport.new(report_params)
        if report.save
          render json: report, status: :created
        else
          render json: report.errors, status: :unprocessable_entity
        end
      end

      def generate_report
        render json: { message: "Report generation initiated" }
      end

      private

      def report_params
        params.require(:report).permit(:name, :report_type, :schedule, :recipients)
      end
    end
  end
end