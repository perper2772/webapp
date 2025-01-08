const DEFAULT_URL = APP_GLOBAL.ENV[__ENV__]['DEFAULT'].SERVER_IP + APP_GLOBAL.ENV[__ENV__]['DEFAULT'].SERVER_PATH

APP_GLOBAL.API = {
  BASIS: {
    //基础服务
    'basis-user-login': DEFAULT_URL + '/origin/internal/operation/auth/login',

    'process-repo-folder-rootdir': DEFAULT_URL + '/process/internal/operation/repo/process/folder/rootdir',
    'process-repo-folder-list': DEFAULT_URL + '/process/internal/operation/repo/process/folder/list',
    'process-repo-folder-add': DEFAULT_URL + '/process/internal/operation/repo/process/folder/add',
    'process-repo-folder-delete': DEFAULT_URL + '/process/internal/operation/repo/process/folder/delete',
    'process-repo-folder-mkdir': DEFAULT_URL + '/process/internal/operation/repo/process/folder/mkdir',
    'process-repo-folder-deploy': DEFAULT_URL + '/process/internal/operation/repo/process/folder/deploy',
    'process-repo-folder-uninstall': DEFAULT_URL + '/process/internal/operation/repo/process/folder/uninstall',
    'process-repo-folder-remove': DEFAULT_URL + '/process/internal/operation/repo/process/folder/remove',

    'process-repo-file-list': DEFAULT_URL + '/process/internal/operation/repo/process/file/list',
    'process-repo-file-deploy': DEFAULT_URL + '/process/internal/operation/repo/process/file/deploy',
    'process-repo-file-remove': DEFAULT_URL + '/process/internal/operation/repo/process/file/remove',
    'process-repo-file-upload': DEFAULT_URL + '/process/internal/operation/repo/process/file/upload',
    'process-repo-file-read': DEFAULT_URL + '/process/internal/operation/repo/process/file/read',
    'process-repo-file-save': DEFAULT_URL + '/process/internal/operation/repo/process/file/save',

    'bundle-repo-file-count': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/count',
    'bundle-repo-file-list': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/list',
    'bundle-repo-file-stop': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/stop',
    'bundle-repo-file-start': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/start',
    'bundle-repo-file-update': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/update',
    'bundle-repo-file-uninstall': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/uninstall',
    'bundle-repo-file-install': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/install',
    'bundle-repo-file-upload': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/upload',
  },
}
