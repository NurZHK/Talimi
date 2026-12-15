import { GRADES } from '../data/content'
import { useLang } from '../i18n'

/** A birthday must be a real date and the student between 5 and 25 years old. */
export function validBirth(birth: string) {
  const d = new Date(birth)
  if (!birth || isNaN(+d)) return false
  const age = (Date.now() - +d) / 31_557_600_000
  return age >= 5 && age <= 25
}
/** Grade suggested by age (school starts at about 6–7). */
export function suggestGrade(birth: string) {
  if (!validBirth(birth)) return 0
  const age = Math.floor((Date.now() - +new Date(birth)) / 31_557_600_000)
  return Math.min(11, Math.max(1, age - 6))
}
export function isBirthdayToday(birth: string | null) {
  if (!birth) return false
  const d = new Date(birth), n = new Date()
  return d.getMonth() === n.getMonth() && d.getDate() === n.getDate()
}

interface Props { birth: string; grade: number; onBirth: (v: string) => void; onGrade: (g: number) => void }

export default function ProfileFields({ birth, grade, onBirth, onGrade }: Props) {
  const { t } = useLang()
  const today = new Date().toISOString().slice(0, 10)
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm text-talimi-muted mb-1.5" htmlFor="pf-birth">{t('birth_label')}</label>
        <input id="pf-birth" type="date" className="input" required max={today} min="1995-01-01" value={birth}
          onChange={(e) => { onBirth(e.target.value); if (!grade) onGrade(suggestGrade(e.target.value)) }} />
      </div>
      <div>
        <label className="block text-sm text-talimi-muted mb-1.5" htmlFor="pf-grade">{t('grade_label')}</label>
        <select id="pf-grade" className="input" required value={grade || ''} onChange={(e) => onGrade(Number(e.target.value))}>
          <option value="" disabled>—</option>
          {GRADES.map((g) => <option key={g} value={g}>{t('grade', { n: g })}</option>)}
        </select>
      </div>
      <p className="text-xs text-talimi-muted">{t('profile_privacy')}</p>
    </div>
  )
}
