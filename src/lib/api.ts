export type ApiProject = {
  id: number;
  title: string;
  url: string;
  target: string;
  task: string;
  about_company: string | null;
  stages: string | null;
  result: string | null;
  progress: string | null;
  preview_img: string | null;
  notebook_img: string | null;
  main_img: string | null;
  created_at?: string | null;
};

const API_BASE_URL = process.env.API_BASE_URL;

async function apiJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    // не кешируем, чтобы админ всегда видел актуальные данные
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(
      `API error ${res.status}: ${res.statusText}${
        text ? ` – ${text.slice(0, 200)}` : ''
      }`
    );
  }

  return res.json() as Promise<T>;
}

// Список проектов ("/projects" из бекенда: https://dagcode-back.105dev.online/openapi.json)
export async function fetchProjectsFromApi(): Promise<ApiProject[]> {
  return apiJson<ApiProject[]>('/projects');
}

// Полный проект по id ("/projects/{project_id}")
export async function fetchProjectFromApi(
  projectId: number | string
): Promise<ApiProject> {
  return apiJson<ApiProject>(`/projects/${projectId}`);
}

// Создать проект (POST /projects, multipart/form-data)
export async function createProjectOnApi(formData: FormData) {
  const res = await fetch(`${API_BASE_URL}/projects`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(
      `Create project failed ${res.status}: ${res.statusText}${
        text ? ` – ${text.slice(0, 200)}` : ''
      }`
    );
  }

  return res.json();
}

// Обновить проект (PUT /projects/{project_id}, multipart/form-data)
export async function updateProjectOnApi(
  projectId: number | string,
  formData: FormData
) {
  const res = await fetch(`${API_BASE_URL}/projects/${projectId}`, {
    method: 'PUT',
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(
      `Update project failed ${res.status}: ${res.statusText}${
        text ? ` – ${text.slice(0, 200)}` : ''
      }`
    );
  }

  return res.json();
}

// Удалить проект (DELETE /projects/{project_id})
export async function deleteProjectOnApi(projectId: number | string) {
  const res = await fetch(`${API_BASE_URL}/projects/${projectId}`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(
      `Delete project failed ${res.status}: ${res.statusText}${
        text ? ` – ${text.slice(0, 200)}` : ''
      }`
    );
  }

  return res.json();
}


