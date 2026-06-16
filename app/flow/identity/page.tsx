"use client";

import { FlowRunner } from "@/components/flow/FlowRunner";
import {
  WelcomeScreen,
  CountryScreen,
  VerifyMethodScreen,
  UAEPassScreen,
  VerifiedScreen,
  ReviewDetailsScreen,
  TaxScreen,
  ContactScreen,
  EmploymentScreen,
  TradingScreen,
  DisclosuresScreen,
  BackgroundCheckScreen,
  IdentityReviewScreen,
  ManualReviewScreen,
} from "@/components/flow/screens";

const CUSTOMER = {
  name: "Mohammed Jamal Al-Rashidi",
  firstName: "Mohammed",
  lastName: "Al-Rashidi",
  dob: "8 November 1985",
  nationality: "Emirati (UAE)",
  documentNumber: "784-1985-9876543-1",
  address: "Apartment 22, Jumeirah Heights, Dubai, UAE",
  email: "mohammed.alrashidi@example.ae",
  phone: "+971 50 987 6543",
  taxId: "784-1985-9876543-1",
  employer: "Abu Dhabi National Energy Company (TAQA)",
  income: "AED 420,000 / year (approx. USD 114,000)",
  accountNumber: "282306517",
};

export default function IdentityFlow() {
  return (
    <FlowRunner
      scenarioLabel="Scenario 3 — Identity Consider · Manual Review"
      scenarioHref="/scenario/identity"
      steps={[
        {
          title: "Welcome",
          nextLabel: "Get started",
          screen: <WelcomeScreen name={CUSTOMER.name} />,
        },
        {
          title: "Country of residence",
          screen: <CountryScreen />,
        },
        {
          title: "Identity verification",
          screen: <VerifyMethodScreen />,
        },
        {
          title: "UAE PASS authentication",
          screen: <UAEPassScreen />,
        },
        {
          title: "Identity verified",
          nextLabel: "Review my details",
          screen: <VerifiedScreen method="UAE PASS" />,
        },
        {
          title: "Review details",
          screen: (
            <ReviewDetailsScreen
              firstName={CUSTOMER.firstName}
              lastName={CUSTOMER.lastName}
              dob={CUSTOMER.dob}
              nationality={CUSTOMER.nationality}
              documentNumber={CUSTOMER.documentNumber}
              address={CUSTOMER.address}
            />
          ),
        },
        {
          title: "Tax identification",
          screen: <TaxScreen taxId={CUSTOMER.taxId} />,
        },
        {
          title: "Contact details",
          screen: <ContactScreen email={CUSTOMER.email} phone={CUSTOMER.phone} />,
        },
        {
          title: "Employment & income",
          screen: <EmploymentScreen employer={CUSTOMER.employer} income={CUSTOMER.income} />,
        },
        {
          title: "Investment experience",
          screen: <TradingScreen />,
        },
        {
          title: "Regulatory disclosures",
          nextLabel: "Run background check",
          screen: <DisclosuresScreen />,
        },
        {
          title: "Background check",
          nextLabel: "Re-submit documents",
          screen: (
            <BackgroundCheckScreen
              isIdentityScenario
              checkResults={{
                doc_quality: "consider",
                face_match: "consider",
                doc_auth: "clear",
                identity: "clear",
              }}
            />
          ),
        },
        {
          title: "Document re-submission",
          nextLabel: "Submit for review",
          screen: <IdentityReviewScreen name={CUSTOMER.name} />,
        },
        {
          title: "Application submitted",
          screen: (
            <ManualReviewScreen
              accountNumber={CUSTOMER.accountNumber}
              name={CUSTOMER.name}
              reason="identity"
            />
          ),
        },
      ]}
    />
  );
}
