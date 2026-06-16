import ReportPage from "@/components/ReportPage";

const ACCOUNT_ID = "ea9035fa-64dc-4350-baa8-3c6a68d9c5cc";
const ACCOUNT_NUMBER = "280862283";

const accountCreationRequest = {
  contact: {
    email_address: "khalid.almansoori@example.ae",
    phone_number: "+971501234567",
    street_address: ["Villa 12, Al Barsha 2"],
    city: "Dubai",
    state: "",
    postal_code: "",
    country: "UAE"
  },
  identity: {
    given_name: "Khalid",
    middle_name: "Saeed",
    family_name: "Al-Mansoori",
    date_of_birth: "1992-03-15",
    tax_id: "784-1992-1234567-8",
    tax_id_type: "OTHER",
    country_of_citizenship: "UAE",
    country_of_birth: "UAE",
    country_of_tax_residence: "UAE",
    funding_source: ["employment_income"],
    visa_type: null,
    visa_expiration_date: null
  },
  disclosures: {
    is_control_person: false,
    is_affiliated_exchange_or_finra: false,
    is_politically_exposed: false,
    immediate_family_exposed: false
  },
  agreements: [
    {
      agreement: "margin_agreement",
      signed_at: "2025-12-01T09:00:00Z",
      ip_address: "192.168.1.10"
    },
    {
      agreement: "account_agreement",
      signed_at: "2025-12-01T09:00:00Z",
      ip_address: "192.168.1.10"
    },
    {
      agreement: "customer_agreement",
      signed_at: "2025-12-01T09:00:00Z",
      ip_address: "192.168.1.10"
    }
  ],
  documents: [
    {
      document_type: "identity_verification",
      document_sub_type: "passport",
      content: "BASE64_ENCODED_IMAGE_DATA",
      mime_type: "image/jpeg"
    }
  ],
  trusted_contact: {
    given_name: "Fatima",
    family_name: "Al-Mansoori",
    email_address: "fatima.almansoori@example.ae"
  },
  enabled_assets: ["us_equity"]
};

const accountCreationResponse = {
  id: ACCOUNT_ID,
  account_number: ACCOUNT_NUMBER,
  status: "SUBMITTED",
  crypto_status: "INACTIVE",
  currency: "USD",
  last_equity: "0",
  created_at: "2025-12-01T09:01:22.342Z",
  contact: {
    email_address: "khalid.almansoori@example.ae",
    phone_number: "+971501234567",
    street_address: ["Villa 12, Al Barsha 2"],
    city: "Dubai",
    state: "",
    postal_code: "",
    country: "UAE"
  },
  identity: {
    tax_id_type: "OTHER",
    given_name: "Khalid",
    middle_name: "Saeed",
    family_name: "Al-Mansoori",
    date_of_birth: "1992-03-15",
    tax_id: "784-1992-1234567-8",
    country_of_citizenship: "UAE",
    country_of_birth: "UAE",
    country_of_tax_residence: "UAE",
    funding_source: ["employment_income"]
  },
  disclosures: {
    is_control_person: false,
    is_affiliated_exchange_or_finra: false,
    is_politically_exposed: false,
    immediate_family_exposed: false
  },
  agreements: [
    { agreement: "margin_agreement", signed_at: "2025-12-01T09:00:00Z", ip_address: "192.168.1.10" },
    { agreement: "account_agreement", signed_at: "2025-12-01T09:00:00Z", ip_address: "192.168.1.10" },
    { agreement: "customer_agreement", signed_at: "2025-12-01T09:00:00Z", ip_address: "192.168.1.10" }
  ],
  trusted_contact: {
    given_name: "Fatima",
    family_name: "Al-Mansoori",
    email_address: "fatima.almansoori@example.ae"
  },
  enabled_assets: ["us_equity"]
};

const cipRequest = {
  provider_name: ["onfido", "jumio"],
  kyc: {
    id: "kyc-happy-001",
    risk_score: 10,
    risk_level: "LOW",
    applicant_name: "Khalid Saeed Al-Mansoori",
    email_address: "khalid.almansoori@example.ae",
    nationality: "UAE",
    date_of_birth: "1992-03-15",
    address: {
      full: "Villa 12, Al Barsha 2, Dubai, UAE"
    },
    date_of_approval: "2025-12-01",
    tax_id: "784-1992-1234567-8"
  },
  document: {
    id: "doc-happy-001",
    result: "clear",
    status: "complete",
    created_at: "2025-12-01T09:05:00Z",
    date_of_birth: "1992-03-15",
    date_of_expiry: "2030-03-15",
    document_numbers: [{ type: "document_number", value: "A12345678" }],
    document_type: "passport",
    first_name: "Khalid",
    gender: "Male",
    issuing_country: "ARE",
    issuing_state: null,
    last_name: "Al-Mansoori",
    breakdown: {
      age_validation: {
        result: "clear",
        breakdown: {
          minimum_accepted_age: { result: "clear" }
        }
      },
      compromised_document: { result: "clear" },
      police_record: { result: "clear" },
      data_comparison: {
        result: "clear",
        breakdown: {
          issuing_country: { result: "clear" },
          date_of_expiry: { result: "clear" },
          document_numbers: { result: "clear" },
          document_type: { result: "clear" },
          first_name: { result: "clear" },
          gender: { result: "clear" },
          date_of_birth: { result: "clear" },
          last_name: { result: "clear" }
        }
      },
      data_validation: {
        result: "clear",
        breakdown: {
          document_numbers: { result: "clear" },
          gender: { result: "clear" },
          date_of_birth: { result: "clear" },
          date_of_expiry: { result: "clear" },
          mrz: { result: "clear" },
          barcode: { result: "not_applicable" }
        }
      },
      image_integrity: {
        result: "clear",
        breakdown: {
          colour_picture: { result: "clear" },
          conclusive_document_quality: { result: "clear" },
          image_quality: { result: "clear" },
          supported_document: { result: "clear" }
        }
      },
      visual_authenticity: {
        result: "clear",
        breakdown: {
          digital_tampering: { result: "clear" },
          face_detection: { result: "clear" },
          fonts: { result: "clear" },
          original_document_present: { result: "clear" },
          picture_face_integrity: { result: "clear" },
          security_features: { result: "clear" },
          template: { result: "clear" }
        }
      }
    }
  },
  photo: {
    id: "photo-happy-001",
    result: "clear",
    created_at: "2025-12-01T09:06:00Z",
    breakdown: {
      face_comparison: {
        result: "clear",
        breakdown: {
          face_match: { result: "clear", properties: { score: "0.99" } }
        }
      },
      image_integrity: {
        result: "clear",
        breakdown: {
          face_detected: { result: "clear" },
          source_integrity: { result: "clear" }
        }
      },
      visual_authenticity: {
        result: "clear",
        breakdown: {
          spoofing_detection: { result: "clear", properties: { score: "0.98" } }
        }
      }
    }
  },
  identity: {
    id: "identity-happy-001",
    result: "clear",
    status: "complete",
    created_at: "2025-12-01T09:07:00Z",
    matched_address: { result: "clear" },
    breakdown: {
      address: { result: "clear" },
      date_of_birth: { result: "clear" }
    },
    properties: {
      matched_address: "Villa 12, Al Barsha 2, Dubai, UAE"
    }
  },
  watchlist: {
    id: "watchlist-happy-001",
    result: "clear",
    status: "complete",
    created_at: "2025-12-01T09:08:00Z",
    breakdown: {
      politically_exposed_person: { result: "clear" },
      sanction: { result: "clear" },
      adverse_media: { result: "clear" },
      monitored_lists: { result: "clear" }
    }
  }
};

const cipResponse = {
  id: "cip-happy-001",
  account_id: ACCOUNT_ID,
  created_at: "2025-12-01T09:10:00Z",
  updated_at: "2025-12-01T09:10:00Z",
  provider_name: ["onfido", "jumio"],
  kyc: {
    id: "kyc-happy-001",
    result: "clear",
    status: "complete"
  },
  results: {
    document: {
      id: "doc-happy-001",
      result: "clear",
      status: "complete"
    },
    photo: {
      id: "photo-happy-001",
      result: "clear",
      status: "complete"
    },
    identity: {
      id: "identity-happy-001",
      result: "clear",
      status: "complete"
    },
    watchlist: {
      id: "watchlist-happy-001",
      result: "clear",
      status: "complete"
    }
  }
};

export default function HappyFlowReport() {
  return (
    <ReportPage
      report={{
        title: "Scenario 1 — Happy Flow",
        scenario: "All KYC checks pass with no flags. Account approved.",
        status: "clear",
        customer: {
          name: "Khalid Saeed Al-Mansoori",
          email: "khalid.almansoori@example.ae",
          phone: "+971501234567",
          dob: "1992-03-15",
          nationality: "Emirati (UAE)",
          country_of_tax_residence: "UAE",
          tax_id: "784-1992-1234567-8",
          address: "Villa 12, Al Barsha 2, Dubai, UAE",
        },
        alpaca: {
          account_id: ACCOUNT_ID,
          account_number: ACCOUNT_NUMBER,
        },
        accountCreation: {
          endpoint: "https://broker-api.sandbox.alpaca.markets/v1/accounts",
          method: "POST",
          request: accountCreationRequest,
          response: accountCreationResponse,
        },
        cipResults: {
          endpoint: `https://broker-api.sandbox.alpaca.markets/v1/accounts/${ACCOUNT_ID}/cip`,
          method: "POST",
          request: cipRequest,
          response: cipResponse,
        },
      }}
    />
  );
}
