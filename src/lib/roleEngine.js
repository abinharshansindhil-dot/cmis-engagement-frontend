/**
 * Role Logic Engine for Team Gig 'Em External Core
 * 
 * Determines user role based on email domain and registration flags
 * Roles: PARTNER, FORMER_STUDENT, FRIEND
 */

/**
 * Determines the role for a new external user
 * @param {string} email - User's email address
 * @param {boolean} isFormerStudent - Whether user checked "Former Student" box
 * @param {Array<Object>} companyList - List of companies from Team Howdy's Admin Service
 * @returns {Promise<string>} - Assigned role (PARTNER, FORMER_STUDENT, or FRIEND)
 */
export async function determineRole(email, isFormerStudent, companyList = null) {
  // If company list not provided, fetch from Team Howdy's Config API
  if (!companyList) {
    try {
      const response = await fetch('/api/admin/companies');
      if (response.ok) {
        companyList = await response.json();
      } else {
        companyList = [];
      }
    } catch (error) {
      console.error('Failed to fetch company list:', error);
      companyList = [];
    }
  }

  // Extract domain from email
  const emailDomain = email.split('@')[1]?.toLowerCase();

  // Check if email domain matches any company in the list
  const isPartnerDomain = companyList.some(
    company => company.domain?.toLowerCase() === emailDomain
  );

  // Role Logic:
  // 1. If Former Student box checked -> FORMER_STUDENT
  // 2. Else if email domain matches Company List -> PARTNER
  // 3. Else -> FRIEND
  
  if (isFormerStudent) {
    return 'FORMER_STUDENT';
  } else if (isPartnerDomain) {
    return 'PARTNER';
  } else {
    return 'FRIEND';
  }
}

/**
 * Validates class year format
 * @param {string} classYear - Class year in format '26
 * @returns {boolean} - Whether format is valid
 */
export function validateClassYear(classYear) {
  const pattern = /^'\d{2}$/;
  return pattern.test(classYear);
}

/**
 * Gets role display information
 * @param {string} role - Role identifier
 * @returns {Object} - Display name and description
 */
export function getRoleInfo(role) {
  const roleMap = {
    PARTNER: {
      displayName: 'Partner',
      description: 'Company partner with board membership',
      benefits: ['Early event access', 'Priority mentorship matching', 'Exclusive networking']
    },
    FORMER_STUDENT: {
      displayName: 'Former Student',
      description: 'Texas A&M alumni',
      benefits: ['Alumni network access', 'Mentorship opportunities', 'Event participation']
    },
    FRIEND: {
      displayName: 'Friend',
      description: 'Community supporter',
      benefits: ['Event participation', 'Community engagement', 'Networking opportunities']
    }
  };

  return roleMap[role] || roleMap.FRIEND;
}
