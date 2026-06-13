import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovHptechboardApi implements ICredentialType {
        name = 'N8nDevApisetuGovHptechboardApi';

        displayName = 'Apisetu Gov Hptechboard API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovHptechboard/apisetu-gov-hptechboard.svg', dark: 'file:../nodes/ApisetuGovHptechboard/apisetu-gov-hptechboard.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/hptechboard/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/hptechboard/v3',
                        description: 'The base URL of your Apisetu Gov Hptechboard API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
