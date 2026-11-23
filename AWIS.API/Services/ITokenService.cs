using AWIS.Domain;

namespace AWIS.API.Services;

public interface ITokenService
{
    Task<string> CreateTokenAsync(AppUser user);
}

