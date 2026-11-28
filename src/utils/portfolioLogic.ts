export interface BionicToken {
  bold: string;
  rest: string;
  trailingSpace: string;
}

/**
 * Splits a string into Bionic Reading tokens by bolding the initial fixation
 * portion of each word while preserving trailing whitespace/punctuation flow.
 */
export function toBionicTokens(text: string): BionicToken[] {
  if (!text) return [];
  const rawTokens = text.match(/\S+\s*/g) ?? [];
  return rawTokens.map((token) => {
    const match = token.match(/^([^\s]+)(\s*)$/);
    const word = match ? match[1] : token;
    const trailingSpace = match ? match[2] : '';

    // Count leading alphanumeric characters to decide fixation length
    const alphaMatch = word.match(/^([A-Za-z0-9'’-]+)(.*)$/);
    if (!alphaMatch) {
      return { bold: '', rest: word, trailingSpace };
    }
    const core = alphaMatch[1];
    const suffix = alphaMatch[2];
    const len = core.length;
    const boldLen = len <= 1 ? 1 : len <= 3 ? 1 : Math.ceil(len * 0.45);
    return {
      bold: core.slice(0, boldLen),
      rest: core.slice(boldLen) + suffix,
      trailingSpace,
    };
  });
}

/**
 * Wraps an integer index into [0, length - 1].
 */
export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/**
 * Computes the shortest signed circular offset between itemIndex and activeIndex
 * for a carousel of `length` items.
 */
export function getShortestCarouselOffset(
  itemIndex: number,
  activeIndex: number,
  length: number
): number {
  if (length <= 0) return 0;
  const normalizedActive = wrapIndex(activeIndex, length);
  let diff = itemIndex - normalizedActive;
  const half = length / 2;
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateContactForm(input: ContactFormInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please write a short note (at least 10 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface BookingFormInput {
  name: string;
  email: string;
  slot: string;
  topic: string;
}

export function validateBookingForm(input: BookingFormInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Name is required.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Valid email is required.';
  }
  if (!input.slot.trim()) {
    errors.slot = 'Select a preferred time slot.';
  }
  if (!input.topic.trim()) {
    errors.topic = 'Select a conversation topic.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
