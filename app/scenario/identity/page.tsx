import ReportPage from "@/components/ReportPage";

const ACCOUNT_ID = "f8b23e36-a976-4e11-93a8-8426eb1b08ca";
const ACCOUNT_NUMBER = "282306517";

const accountCreationRequest = {
  contact: {
    email_address: "mohammed.alrashidi@example.ae",
    phone_number: "+971509876543",
    street_address: ["Apartment 22, Jumeirah Heights"],
    city: "Dubai",
    state: "",
    postal_code: "",
    country: "UAE"
  },
  identity: {
    given_name: "Mohammed",
    middle_name: "Jamal",
    family_name: "Al-Rashidi",
    date_of_birth: "1985-11-08",
    tax_id: "784-1985-9876543-1",
    tax_id_type: "OTHER",
    country_of_citizenship: "UAE",
    country_of_birth: "UAE",
    country_of_tax_residence: "UAE",
    funding_source: ["employment_income", "savings"],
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
      signed_at: "2025-12-10T14:00:00Z",
      ip_address: "192.168.1.55"
    },
    {
      agreement: "account_agreement",
      signed_at: "2025-12-10T14:00:00Z",
      ip_address: "192.168.1.55"
    },
    {
      agreement: "customer_agreement",
      signed_at: "2025-12-10T14:00:00Z",
      ip_address: "192.168.1.55"
    }
  ],
  documents: [
    {
      document_type: "identity_verification",
      document_sub_type: "national_identity_card",
      content: "BASE64_ENCODED_IMAGE_DATA",
      mime_type: "image/jpeg"
    }
  ],
  trusted_contact: {
    given_name: "Sara",
    family_name: "Al-Rashidi",
    email_address: "sara.alrashidi@example.ae"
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
  created_at: "2025-12-10T14:01:08.211Z",
  contact: {
    email_address: "mohammed.alrashidi@example.ae",
    phone_number: "+971509876543",
    street_address: ["Apartment 22, Jumeirah Heights"],
    city: "Dubai",
    state: "",
    postal_code: "",
    country: "UAE"
  },
  identity: {
    tax_id_type: "OTHER",
    given_name: "Mohammed",
    middle_name: "Jamal",
    family_name: "Al-Rashidi",
    date_of_birth: "1985-11-08",
    tax_id: "784-1985-9876543-1",
    country_of_citizenship: "UAE",
    country_of_birth: "UAE",
    country_of_tax_residence: "UAE",
    funding_source: ["employment_income", "savings"]
  },
  disclosures: {
    is_control_person: false,
    is_affiliated_exchange_or_finra: false,
    is_politically_exposed: false,
    immediate_family_exposed: false
  },
  agreements: [
    { agreement: "margin_agreement", signed_at: "2025-12-10T14:00:00Z", ip_address: "192.168.1.55" },
    { agreement: "account_agreement", signed_at: "2025-12-10T14:00:00Z", ip_address: "192.168.1.55" },
    { agreement: "customer_agreement", signed_at: "2025-12-10T14:00:00Z", ip_address: "192.168.1.55" }
  ],
  trusted_contact: {
    given_name: "Sara",
    family_name: "Al-Rashidi",
    email_address: "sara.alrashidi@example.ae"
  },
  enabled_assets: ["us_equity"]
};

const cipRequest = {
  provider_name: ["onfido", "jumio"],
  kyc: {
    id: "kyc-identity-001",
    risk_score: 45,
    risk_level: "MEDIUM",
    applicant_name: "Mohammed Jamal Al-Rashidi",
    email_address: "mohammed.alrashidi@example.ae",
    nationality: "UAE",
    date_of_birth: "1985-11-08",
    address: {
      full: "Apartment 22, Jumeirah Heights, Dubai, UAE"
    },
    date_of_approval: "2025-12-10",
    tax_id: "784-1985-9876543-1"
  },
  document: {
    id: "doc-identity-001",
    result: "consider",
    status: "complete",
    created_at: "2025-12-10T14:05:00Z",
    date_of_birth: "1985-11-08",
    date_of_expiry: "2028-11-08",
    document_numbers: [{ type: "document_number", value: "784-1985-9876543-1" }],
    document_type: "national_identity_card",
    first_name: "Mohammed",
    gender: "Male",
    issuing_country: "ARE",
    issuing_state: null,
    last_name: "Al-Rashidi",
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
        result: "consider",
        breakdown: {
          issuing_country: { result: "clear" },
          date_of_expiry: { result: "clear" },
          document_numbers: { result: "clear" },
          document_type: { result: "clear" },
          first_name: { result: "consider" },
          gender: { result: "consider" },
          date_of_birth: { result: "consider" },
          last_name: { result: "consider" }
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
        result: "consider",
        breakdown: {
          colour_picture: { result: "clear" },
          conclusive_document_quality: { result: "consider" },
          image_quality: { result: "consider" },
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
    id: "photo-identity-001",
    result: "consider",
    created_at: "2025-12-10T14:06:00Z",
    breakdown: {
      face_comparison: {
        result: "consider",
        breakdown: {
          face_match: {
            result: "consider",
            properties: { score: "0.75" }
          }
        }
      },
      image_integrity: {
        result: "consider",
        breakdown: {
          face_detected: { result: "clear" },
          source_integrity: { result: "consider" }
        }
      },
      visual_authenticity: {
        result: "consider",
        breakdown: {
          spoofing_detection: {
            result: "consider",
            properties: { score: "0.40" }
          }
        }
      }
    }
  },
  identity: {
    id: "identity-identity-001",
    result: "clear",
    status: "complete",
    created_at: "2025-12-10T14:07:00Z",
    matched_address: { result: "clear" },
    breakdown: {
      address: { result: "clear" },
      date_of_birth: { result: "clear" }
    },
    properties: {
      matched_address: "Apartment 22, Jumeirah Heights, Dubai, UAE"
    }
  },
  watchlist: {
    id: "watchlist-identity-001",
    result: "clear",
    status: "complete",
    created_at: "2025-12-10T14:08:00Z",
    breakdown: {
      politically_exposed_person: { result: "clear" },
      sanction: { result: "clear" },
      adverse_media: { result: "clear" },
      monitored_lists: { result: "clear" }
    }
  }
};

const cipResponse = {
  id: "cip-identity-001",
  account_id: ACCOUNT_ID,
  created_at: "2025-12-10T14:10:00Z",
  updated_at: "2025-12-10T14:10:00Z",
  provider_name: ["onfido", "jumio"],
  kyc: {
    id: "kyc-identity-001",
    result: "consider",
    status: "complete"
  },
  results: {
    document: {
      id: "doc-identity-001",
      result: "consider",
      status: "complete",
      breakdown: {
        image_integrity: {
          result: "consider",
          breakdown: {
            conclusive_document_quality: { result: "consider" },
            image_quality: { result: "consider" }
          }
        },
        data_comparison: {
          result: "consider",
          breakdown: {
            date_of_birth: { result: "consider" },
            first_name: { result: "consider" },
            gender: { result: "consider" },
            last_name: { result: "consider" }
          }
        }
      }
    },
    photo: {
      id: "photo-identity-001",
      result: "consider",
      status: "complete",
      breakdown: {
        face_comparison: {
          result: "consider",
          breakdown: {
            face_match: { result: "consider", properties: { score: "0.75" } }
          }
        },
        visual_authenticity: {
          result: "consider",
          breakdown: {
            spoofing_detection: { result: "consider", properties: { score: "0.40" } }
          }
        },
        image_integrity: {
          result: "consider",
          breakdown: {
            source_integrity: { result: "consider" }
          }
        }
      }
    },
    identity: {
      id: "identity-identity-001",
      result: "clear",
      status: "complete"
    },
    watchlist: {
      id: "watchlist-identity-001",
      result: "clear",
      status: "complete"
    }
  }
};

export default function IdentityReport() {
  return (
    <ReportPage
      report={{
        title: "Scenario 3 — Identity Consider",
        scenario: "Document image quality and photo biometric checks return consider. Face match score 75, visual authenticity score 40. Requires manual identity review.",
        status: "identity_consider",
        customer: {
          name: "Mohammed Jamal Al-Rashidi",
          email: "mohammed.alrashidi@example.ae",
          phone: "+971509876543",
          dob: "1985-11-08",
          nationality: "Emirati (UAE)",
          country_of_tax_residence: "UAE",
          tax_id: "784-1985-9876543-1",
          address: "Apartment 22, Jumeirah Heights, Dubai, UAE",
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
