export enum progressStatuses {
  /**
   * Started a course
   */
  INITIALIZED = 'INITIALIZED',
  /**
   * Watched a video
   */
  // EXPERIENCED = 'EXPERIENCED',
  /**
   * Started a quiz
   */
  // ATTEMPTED = 'ATTEMPTED',
  /**
   * Progressed
   */
  IN_PROGRESS = 'IN_PROGRESS',
  /**
   * Submitted an answer
   */
  // ANSWERED = 'ANSWERED',
  /**
   * Finished the quiz
   */
  COMPLETED = 'COMPLETED',
  /**
   * Passed
   */
  // PASSED = 'PASSED',
  /**
   * Failed
   */
  // FAILED = 'FAILED',
}

export const statusOptions = [
  { label: 'New', value: 'NEW' },
  { label: 'Enrolled to course', value: 'ENROLLED' },
  { label: 'Rejected', value: 'REJECTED' },
]

export const months = [
  { id: 1, title: '1' },
  { id: 2, title: '2' },
  { id: 3, title: '3' },
  { id: 4, title: '4' },
  { id: 5, title: '5' },
  { id: 6, title: '6' },
  { id: 7, title: '7' },
  { id: 8, title: '8' },
  { id: 9, title: '9' },
  { id: 10, title: '10' },
  { id: 11, title: '11' },
  { id: 12, title: '12' },
]
