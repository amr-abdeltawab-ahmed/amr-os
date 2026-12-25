const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** YYYY-MM to a month count, so periods can be compared and drawn. */
export const monthIndex = (value: string) => {
  const [year, month] = value.split('-').map(Number)
  return year * 12 + month - 1
}
export const formatMonth = (value: string) => {
  const [year, month] = value.split('-').map(Number)
  return months[month - 1] ? `${months[month - 1]} ${year}` : value
}
export const formatPeriod = (start: string, end?: string) =>
  start === end ? formatMonth(start) : `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`
