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
  AgreementsScreen,
  AccountApprovedScreen,
} from "@/components/flow/screens";

const CUSTOMER = {
  name: "Khalid Saeed Al-Mansoori",
  firstName: "Khalid",
  lastName: "Al-Mansoori",
  dob: "15 March 1992",
  nationality: "Emirati (UAE)",
  documentNumber: "784-1992-1234567-8",
  address: "Villa 12, Al Barsha 2, Dubai, UAE",
  email: "khalid.almansoori@example.ae",
  phone: "+971 50 123 4567",
  taxId: "784-1992-1234567-8",
  employer: "Majid Al Futtaim Group",
  income: "AED 360,000 / year (approx. USD 98,000)",
  accountNumber: "280862283",
};

export default function HappyFlow() {
  return (
    <FlowRunner
      scenarioLabel="Scenario 1 — Happy Flow · All Clear"
      scenarioHref="/scenario/happy"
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
          nextLabel: "Review agreements",
          screen: (
            <BackgroundCheckScreen
              checkResults={{
                ofac: "clear",
                pep: "clear",
                aml: "clear",
                adverse: "clear",
              }}
            />
          ),
        },
        {
          title: "Agreements",
          nextLabel: "Submit application",
          screen: (
            <AgreementsScreen
              name={CUSTOMER.name}
              dob={CUSTOMER.dob}
              taxId={CUSTOMER.taxId}
              address={CUSTOMER.address}
            />
          ),
        },
        {
          title: "Account approved",
          screen: <AccountApprovedScreen accountNumber={CUSTOMER.accountNumber} name={CUSTOMER.name} />,
        },
      ]}
    />
  );
}
