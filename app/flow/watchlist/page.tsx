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
  EDDScreen,
  ManualReviewScreen,
} from "@/components/flow/screens";

const CUSTOMER = {
  name: "Priya Arjun Nair",
  firstName: "Priya",
  lastName: "Nair",
  dob: "22 July 1988",
  nationality: "Indian (IND)",
  documentNumber: "784-1988-7654321-2",
  address: "Flat 4B, Marina Towers, Dubai, UAE",
  email: "priya.nair@example.in",
  phone: "+91 98765 43210",
  taxId: "784-1988-7654321-2",
  employer: "Emirates Investment Authority",
  income: "AED 480,000 / year (approx. USD 130,000)",
  accountNumber: "282976320",
};

export default function WatchlistFlow() {
  return (
    <FlowRunner
      scenarioLabel="Scenario 2 — Watchlist Consider · EDD Required"
      scenarioHref="/scenario/watchlist"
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
          nextLabel: "Provide additional information",
          screen: (
            <BackgroundCheckScreen
              checkResults={{
                ofac: "clear",
                pep: "consider",
                aml: "consider",
                adverse: "consider",
              }}
            />
          ),
        },
        {
          title: "Enhanced Due Diligence",
          nextLabel: "Submit EDD documents",
          screen: <EDDScreen name={CUSTOMER.name} />,
        },
        {
          title: "Application submitted",
          screen: (
            <ManualReviewScreen
              accountNumber={CUSTOMER.accountNumber}
              name={CUSTOMER.name}
              reason="watchlist"
            />
          ),
        },
      ]}
    />
  );
}
