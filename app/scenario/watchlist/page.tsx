import ReportPage from "@/components/ReportPage";

const ACCOUNT_ID = "cfe73bc1-930d-40e0-9b91-bfe60a0a4bf1";
const ACCOUNT_NUMBER = "282976320";

const accountCreationRequest = {
  contact: {
    email_address: "priya.nair@example.in",
    phone_number: "+919876543210",
    street_address: ["Flat 4B, Marina Towers"],
    city: "Dubai",
    state: "",
    postal_code: "",
    country: "UAE"
  },
  identity: {
    given_name: "Priya",
    middle_name: "Arjun",
    family_name: "Nair",
    date_of_birth: "1988-07-22",
    tax_id: "784-1988-7654321-2",
    tax_id_type: "OTHER",
    country_of_citizenship: "IND",
    country_of_birth: "IND",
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
      signed_at: "2025-12-05T11:00:00Z",
      ip_address: "192.168.1.22"
    },
    {
      agreement: "account_agreement",
      signed_at: "2025-12-05T11:00:00Z",
      ip_address: "192.168.1.22"
    },
    {
      agreement: "customer_agreement",
      signed_at: "2025-12-05T11:00:00Z",
      ip_address: "192.168.1.22"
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
    given_name: "Arjun",
    family_name: "Nair",
    email_address: "arjun.nair@example.in"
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
  created_at: "2025-12-05T11:01:14.891Z",
  contact: {
    email_address: "priya.nair@example.in",
    phone_number: "+919876543210",
    street_address: ["Flat 4B, Marina Towers"],
    city: "Dubai",
    state: "",
    postal_code: "",
    country: "UAE"
  },
  identity: {
    tax_id_type: "OTHER",
    given_name: "Priya",
    middle_name: "Arjun",
    family_name: "Nair",
    date_of_birth: "1988-07-22",
    tax_id: "784-1988-7654321-2",
    country_of_citizenship: "IND",
    country_of_birth: "IND",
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
    { agreement: "margin_agreement", signed_at: "2025-12-05T11:00:00Z", ip_address: "192.168.1.22" },
    { agreement: "account_agreement", signed_at: "2025-12-05T11:00:00Z", ip_address: "192.168.1.22" },
    { agreement: "customer_agreement", signed_at: "2025-12-05T11:00:00Z", ip_address: "192.168.1.22" }
  ],
  trusted_contact: {
    given_name: "Arjun",
    family_name: "Nair",
    email_address: "arjun.nair@example.in"
  },
  enabled_assets: ["us_equity"]
};

const cipRequest = {
  provider_name: ["onfido", "jumio"],
  kyc: {
    id: "kyc-watchlist-001",
    risk_score: 55,
    risk_level: "MEDIUM",
    applicant_name: "Priya Arjun Nair",
    email_address: "priya.nair@example.in",
    nationality: "IND",
    date_of_birth: "1988-07-22",
    address: {
      full: "Flat 4B, Marina Towers, Dubai, UAE"
    },
    date_of_approval: "2025-12-05",
    tax_id: "784-1988-7654321-2"
  },
  document: {
    id: "doc-watchlist-001",
    result: "clear",
    status: "complete",
    created_at: "2025-12-05T11:05:00Z",
    date_of_birth: "1988-07-22",
    date_of_expiry: "2031-07-22",
    document_numbers: [{ type: "document_number", value: "B98765432" }],
    document_type: "passport",
    first_name: "Priya",
    gender: "Female",
    issuing_country: "IND",
    issuing_state: null,
    last_name: "Nair",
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
    id: "photo-watchlist-001",
    result: "clear",
    created_at: "2025-12-05T11:06:00Z",
    breakdown: {
      face_comparison: {
        result: "clear",
        breakdown: {
          face_match: { result: "clear", properties: { score: "0.97" } }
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
          spoofing_detection: { result: "clear", properties: { score: "0.96" } }
        }
      }
    }
  },
  identity: {
    id: "identity-watchlist-001",
    result: "clear",
    status: "complete",
    created_at: "2025-12-05T11:07:00Z",
    matched_address: { result: "clear" },
    breakdown: {
      address: { result: "clear" },
      date_of_birth: { result: "clear" }
    },
    properties: {
      matched_address: "Flat 4B, Marina Towers, Dubai, UAE"
    }
  },
  watchlist: {
    id: "watchlist-watchlist-001",
    result: "consider",
    status: "complete",
    created_at: "2025-12-05T11:08:00Z",
    breakdown: {
      politically_exposed_person: {
        result: "consider",
        properties: {
          sources: ["International PEP Registry"],
          name: "Priya Arjun Nair",
          positions: ["Director, UAE Investment Authority (associated)"]
        }
      },
      sanction: { result: "clear" },
      adverse_media: {
        result: "consider",
        properties: {
          sources: ["Reuters", "Gulf News"],
          description: "Subject associated with financial sector regulatory inquiry (2023)"
        }
      },
      monitored_lists: {
        result: "consider",
        properties: {
          list_name: "OFAC SDN Adjacent",
          match_type: "name_similarity",
          score: "0.82"
        }
      }
    }
  }
};

const cipResponse = {
  id: "cip-watchlist-001",
  account_id: ACCOUNT_ID,
  created_at: "2025-12-05T11:10:00Z",
  updated_at: "2025-12-05T11:10:00Z",
  provider_name: ["onfido", "jumio"],
  kyc: {
    id: "kyc-watchlist-001",
    result: "consider",
    status: "complete"
  },
  results: {
    document: {
      id: "doc-watchlist-001",
      result: "clear",
      status: "complete"
    },
    photo: {
      id: "photo-watchlist-001",
      result: "clear",
      status: "complete"
    },
    identity: {
      id: "identity-watchlist-001",
      result: "clear",
      status: "complete"
    },
    watchlist: {
      id: "watchlist-watchlist-001",
      result: "consider",
      status: "complete",
      breakdown: {
        politically_exposed_person: { result: "consider" },
        sanction: { result: "clear" },
        adverse_media: { result: "consider" },
        monitored_lists: { result: "consider" }
      }
    }
  }
};

export default function WatchlistReport() {
  return (
    <ReportPage
      report={{
        title: "Scenario 2 — Watchlist Consider",
        scenario: "Watchlist check returns consider — adverse media, PEP, and monitored lists flagged. Requires Enhanced Due Diligence (EDD) review.",
        status: "watchlist_consider",
        customer: {
          name: "Priya Arjun Nair",
          email: "priya.nair@example.in",
          phone: "+919876543210",
          dob: "1988-07-22",
          nationality: "Indian (IND)",
          country_of_tax_residence: "UAE",
          tax_id: "784-1988-7654321-2",
          address: "Flat 4B, Marina Towers, Dubai, UAE",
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
