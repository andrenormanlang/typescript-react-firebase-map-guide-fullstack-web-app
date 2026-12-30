import { doc, getDoc } from 'firebase/firestore'
import { useCallback, useEffect, useState } from 'react'
import { usersCol } from '../services/firebase'

interface IProps {
	/** Shown before the name, and only when there is one. */
	label?: string
	uid: string
}

const UserName: React.FC<IProps> = ({ label, uid }) => {
	const [name, setName] = useState('')

	const getName = useCallback(async () => {
		const docRef = doc(usersCol, uid)
		const user = await getDoc(docRef)
		if (user.exists()) {
			setName(user.data().displayName)
		}
	}, [uid])

	useEffect(() => {
		// Visitors may not read names; then nothing is shown.
		getName().catch(() => setName(''))
	}, [getName])

	return name ? <span>{label}{name}</span> : null
}

export default UserName
