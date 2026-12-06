import { getData } from '$src/lib/api/getData';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const loadData = async () => {
		const data = await getData();

		if (!data) {
			return [];
		}

		const works = [];

		let count = 0;
		for (const work of data.workList) {
			if (count == 3) {
				break;
			}

			works.push(work);
			count++;
		}

		return works;
	};

	return {
		streamedData: loadData()
	};
};
